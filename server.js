import app from "./app.js";
import { initSocket } from "./socket.js";
import mongoose from 'mongoose';
import dns from "dns"

const port = process.env.PORT || 9000;

const httpServer = initSocket(app);

const server = httpServer.listen(port, () => {
});

dns.setServers(['8.8.8.8', '8.8.4.4']);
dns.setDefaultResultOrder('ipv4first');

// Graceful Shutdown
const gracefulShutdown = () => {
    server.close(async () => {
        try {
            await mongoose.connection.close(false);
            process.exit(0);
        } catch (err) {
            process.exit(1);
        }
    });
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);
