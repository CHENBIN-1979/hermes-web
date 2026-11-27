import { configureAgentLogs } from '../modules/studio/public/agent-logs'
import {
  listLogFiles,
  readLogs,
} from '../modules/hermes/services/runtime/cli'

// hermes-web v0.2: the Ekko agent was removed from this fork; its log tab
// stays empty. The facade keeps the slot so controllers/logs.ts compiles
// unchanged.
configureAgentLogs({
  listPrimaryAgentLogFiles: listLogFiles,
  readPrimaryAgentLogs: readLogs,
  getEkkoLogSource: () => null,
})
