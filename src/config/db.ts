import { Pool } from "pg";
import config from "./env";
export const pool = new Pool({
  connectionString: config.DATABASE_URL,
});

export const database_init = async () => {
  try {
    console.log("Dtabase connected Successfully");
  } catch (error: any) {
    console.log(error.messsgae);
  }
};
