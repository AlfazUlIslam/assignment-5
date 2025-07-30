import { env } from "./config/env";
import { Server } from "http";
import connectDatabase from "./config/connectDatabase";
import app from "./app";
import { seedSuperAdmin } from "./shared/utils";

const port = env.PORT;
const databaseUri = env.MONGODB_URI as string;

let server: Server;

const startServer = () => {
    connectDatabase(databaseUri);
    
    server = app.listen(port, () => console.log(`App listening on port: ${port}`));
};

(async () => {
    startServer();
    await seedSuperAdmin();
})();

process.on("SIGTERM", () => {
    console.log("SIGTERM signal recieved. Server shutting down...");

    if (server) {
        server.close(() => {
            process.exit(1);
        });
    };

    process.exit(1);
});

process.on("unhandledRejection", (error) => {
    console.log("Unhandled rejection detected. Server shutting down...\n", error);

    if (server) {
        server.close(() => {
            process.exit(1);
        });
    };

    process.exit(1);
});

process.on("uncaughtException", (error) => {
    console.log("Uncaught exception detected. Server shutting down...\n", error);

    if (server) {
        server.close(() => {
            process.exit(1);
        });
    };

    process.exit(1);
});