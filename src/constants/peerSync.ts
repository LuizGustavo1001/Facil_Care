export const PEER_STATUS = {
    IDLE: "idle",
    WAITING: "waiting",
    CONNECTING: "connecting",
    TRANSFERRING: "transferring",
    DONE: "done",
    ERROR: "error"
} as const

export const PEER_SYNC_ERROR = {
    HOST_CONNECTION_FAILED: "HostConnectionFailed",
    HOST_NOT_FOUND: "HostNotFound",
    EXPORT_FAILED: "P2PExportFailed",
    IMPORT_FAILED: "P2PImportFailed",
    RECEIVE_FAILED: "P2PReceiveFailed",
    CONNECTION_INTERRUPTED: "P2PConnectionInterrupted",
    NULL: null
} as const