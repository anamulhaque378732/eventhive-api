import express from "express";
import cors from "cors";
import { userRoute } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/event/event.route";
import { bookingRouter } from "./modules/booking/booking.route";
import globalErrorHnadler from "./middleware/error.middleware";
const app = express();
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
app.use("/api/v1/bookings", bookingRouter);
app.get("/", (req, res) => {
    res.send({ message: "Hello World" });
});
app.use((req, res, next) => {
    next({
        statusCode: 404,
        message: `Route not found: ${req.originalUrl}`,
    });
});
app.use(globalErrorHnadler);
export default app;
//# sourceMappingURL=app.js.map