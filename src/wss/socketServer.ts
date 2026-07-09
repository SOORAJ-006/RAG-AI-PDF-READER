import { WebSocketServer, WebSocket } from "ws";
import { IncomingMessage } from "http";
import { onSocketPostError, onSocketPreError } from "./helpers/socketErrorHandler.js";
import chatResponse from "./services/chatResponse.services.js";


export async function initWebSocket(server: any) {
    const wss = new WebSocketServer({ noServer: true })

    server.on("upgrade", (req: IncomingMessage, socket: any, head: Buffer) => {
        socket.on("error", onSocketPreError);

        if (req.url !== "/ws/chat") {
            socket.destroy();
            return;
        }

        wss.handleUpgrade(req, socket, head, (ws) => {
            socket.removeListener("error", onSocketPreError);
            wss.emit("connection", ws, req);
        });
    });

    wss.on("connection", (ws, req) => {
        ws.on("error", onSocketPostError);

        ws.on("message", async (message, isBinary: boolean) => {

            try {
                const { question } = JSON.parse(message.toString());

                console.log("1")

                const answer = await chatResponse(question, ws);

                ws.send(JSON.stringify({
                    success: true,
                    answer,
                }));
            } catch (error: any) {
                console.warn(`Invalid JSON :`, error.message);
                return;
            }
        })

        ws.on("close", () => {
            console.log(`Connection closed`);
        });
    })
}





// > server@1.0.0 start
// > node dist/index.js

// ◇ injected env (0) from .env // tip: ⌘ custom filepath { path: '/custom/path/.env' }
// server running on htpp://localhost:5000
// Failed to obtain server version. Unable to check client-server compatibility. Set checkCompatibility=false to skip version check.
// Invalid JSON : Expected property name or '}' in JSON at position 1 (line 1 column 2)
// Invalid JSON : Unexpected token 'q', "question:""... is not valid JSON