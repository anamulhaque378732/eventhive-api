import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import cors from "cors";
import { userRoute } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/event/event.route";
import { bookingRouter } from "./modules/booking/booking.route";

const app: Application = express();

var corsOptions = {
  origin: ["http://localhost:5000"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", userRoute);

app.use("/api/v1/events", eventRoute);

app.use("/api/v1/bookings",bookingRouter)


app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "Anamul haque",
  });
});
export default app;
