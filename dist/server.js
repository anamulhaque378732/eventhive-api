import app from "./app";
import { database_init } from "./config/db";
import config from "./config/env";
const main = async () => {
    database_init();
    app.listen(config.PORT, () => {
        console.log(`The express server is running on port ${config.PORT}`);
    });
};
main();
//# sourceMappingURL=server.js.map