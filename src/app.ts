import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import cors from "cors";

const app: Application = express();

var corsOptions = {
  origin: ["http://localhost:5000"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "Anamul haque",
  });
});
export default app;
