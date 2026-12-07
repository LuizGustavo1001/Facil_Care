import { PEER_STATUS, PEER_SYNC_ERROR } from "../constants/peerSyncs"

export type PeerStatus = typeof PEER_STATUS[keyof typeof PEER_STATUS]
export type PeerSyncError = typeof PEER_SYNC_ERROR[keyof typeof PEER_SYNC_ERROR]