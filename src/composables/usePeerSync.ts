import { onUnmounted, ref } from "vue"
import { exportDB, importInto } from "dexie-export-import"
import Peer from "peerjs"
import type { DataConnection } from "peerjs"

import db from "../database/db.js"

import type { PeerStatus, PeerSyncError } from "../types/peerSync"
import { PEER_STATUS, PEER_SYNC_ERROR } from "../constants/peerSync"

/**
 * PeerJS connection configuration.
 */
const peerOptions = {
    config: {
        iceServers: [
            {
                urls: "stun:stun.relay.metered.ca:80",
            },
            {
                urls: "turn:global.relay.metered.ca:80",
                username: import.meta.env.VITE_METERED_USERNAME,
                credential: import.meta.env.VITE_METERED_PASSWORD
            },
            {
                urls: "turn:global.relay.metered.ca:80?transport=tcp",
                username: import.meta.env.VITE_METERED_USERNAME,
                credential: import.meta.env.VITE_METERED_PASSWORD
            },
            {
                urls: "turn:global.relay.metered.ca:443",
                username: import.meta.env.VITE_METERED_USERNAME,
                credential: import.meta.env.VITE_METERED_PASSWORD
            },
            {
                urls: "turns:global.relay.metered.ca:443?transport=tcp",
                username: import.meta.env.VITE_METERED_USERNAME,
                credential: import.meta.env.VITE_METERED_PASSWORD
            },
        ]
    }
}

/**
 * Database backup message.
 */
export interface DatabaseBackupMessage {
    type: "DATABASE_BACKUP"
    payload: string
}

/**
 * Checks whether received data is a database backup message.
 */
const isDatabaseBackupMessage = (data: unknown): data is DatabaseBackupMessage => {
    if(typeof data !== "object" || data === null) {
        return false
    }

    const message = data as Record<string, unknown>

    return (
        message.type === "DATABASE_BACKUP" &&
        typeof message.payload === "string"
    )
}

/**
 * Manage WebRTC P2P connection (PeerJS)
 **/
export function usePeerSync(){
    const peerId = ref<string | null>(null)
    const peerStatus = ref<PeerStatus>(PEER_STATUS.IDLE)
    const peerError = ref<PeerSyncError>(PEER_SYNC_ERROR.NULL)

    let peerInstance: Peer | null = null
    let activeConnection: DataConnection | null = null

    /**
     * Closes active P2P connection in memory and destroys the Peer instance.
     *
     * @param keepStatus - `TRUE` represents the state to keep the `peerStatus` (avoid problems when the P2P transferring is done). Otherwise, `FALSE`.
     **/
    const closeSession = (keepStatus: boolean = false): void => {
        // 1. Closes current connection
        if(activeConnection) {
            activeConnection.close()
            activeConnection = null
        }

        // 2. Destroy peerInstace
        if(peerInstance) {
            peerInstance.destroy()
            peerInstance = null
        }

        // 3. Update peerId status
        peerId.value = null
        if(!keepStatus) {
            peerStatus.value = PEER_STATUS.IDLE
        }
    }

    /**
     * HOST MODE: Creates a P2P lobby, expose peerId and waits for a receiver connection.
     *
     * @returns Host PeerJS ID.
     **/
    const startHostSession = () => {
        closeSession()
        peerStatus.value = PEER_STATUS.WAITING
        peerError.value = PEER_SYNC_ERROR.NULL

        return new Promise((resolve, reject) => {
            // iceServers setup
            peerInstance = new Peer(peerOptions)

            peerInstance.on('open', (id: string) => {
                peerId.value = id
                resolve(id)
            })

            peerInstance.on('connection', (conn: DataConnection): void => {
                activeConnection = conn

                conn.on('open', async () => {
                    peerStatus.value = PEER_STATUS.TRANSFERRING

                    try {
                        // Export Dexie database
                        const blob = await exportDB(db)
                        const jsonText = await blob.text()

                        // Send database string data directly via WebRTC
                        const message: DatabaseBackupMessage = {
                            type: "DATABASE_BACKUP",
                            payload: jsonText
                        }

                        conn.send(message)

                        peerStatus.value = PEER_STATUS.DONE
                    } catch(err) {
                        peerStatus.value = PEER_STATUS.ERROR
                        peerError.value = PEER_SYNC_ERROR.EXPORT_FAILED
                        console.error('[usePeerSync]: ', err)
                    }

                    conn.on('close',  () => {
                        if(peerStatus.value !== PEER_STATUS.DONE) {
                            peerStatus.value = PEER_STATUS.ERROR
                            peerError.value = PEER_SYNC_ERROR.CONNECTION_INTERRUPTED
                        }
                    })
                })
            })

            peerInstance.on('error', (err) => {
                peerStatus.value = PEER_STATUS.ERROR
                peerError.value = PEER_SYNC_ERROR.HOST_CONNECTION_FAILED

                console.error('[usePeerSync]: ', err)

                reject(err)
            })
        })
    }

    /**
     * RECEIVER MODE: Connects to the host via hostPeerId and imports the received database.
     *
     * @param hostPeerId Emitter ID from URL *(?peerId=<xxx>)*
     **/
    const connectToHostAndImport = async (hostPeerId: string): Promise<void> => {
        closeSession()
        peerStatus.value = PEER_STATUS.CONNECTING
        peerError.value = PEER_SYNC_ERROR.NULL

        return new Promise<void>((resolve, reject) => {
            const peer = new Peer(peerOptions)
            peerInstance = peer

            let settled: boolean = false

            const rejectTransfer = (error: PeerSyncError, cause?: unknown): void => {
                if(settled) return

                settled = true
                peerStatus.value = PEER_STATUS.ERROR
                peerError.value = error

                if(cause) {
                    console.error("[usePeerSync]:", cause)
                }

                closeSession(true)
                reject(cause ?? new Error(error as string))
            }

            peer.on("error", (err) => {
                rejectTransfer(PEER_SYNC_ERROR.HOST_NOT_FOUND, err)
            })

            peer.on("open", () => {
                const conn = peer.connect(hostPeerId)
                activeConnection = conn

                conn.on("open", () => {
                    peerStatus.value = PEER_STATUS.TRANSFERRING
                })

                conn.on("data", async (data: unknown) => {
                    if(settled) return

                    if(!isDatabaseBackupMessage(data)) return

                    try {
                        const blob = new Blob(
                            [data.payload],
                            { type: "application/json" }
                        )

                        // Import database and replace existing tables
                        await importInto(db, blob, {
                            clearTablesBeforeImport: true,
                        })

                        settled = true
                        peerStatus.value = PEER_STATUS.DONE

                        resolve()
                    } catch(err: unknown) {
                        rejectTransfer(PEER_SYNC_ERROR.IMPORT_FAILED, err)

                    } finally {
                        if(settled) closeSession(true)
                    }
                })

                conn.on("error", (err) => {
                    rejectTransfer(PEER_SYNC_ERROR.RECEIVE_FAILED, err)
                })

                conn.on("close", () => {
                    if(!settled) {
                        rejectTransfer(PEER_SYNC_ERROR.CONNECTION_INTERRUPTED)
                    }
                })
            })
        })
    }

    // Destroys all active connections
    onUnmounted(() => {
        closeSession()
    })

    return { peerId, peerStatus, peerError, startHostSession, connectToHostAndImport, closeSession }
}