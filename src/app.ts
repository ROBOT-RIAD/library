import express,{Application , Request, Response} from 'express';
import errorHandler from './app/middlewares/errorHandler';
import bookRoutes from "./app/routes/book.routes"
import borrowRoutes from "./app/routes/borrow.routes";

const app : Application = express();
app.use(express.json());

app.use("/api", bookRoutes);
app.use("/api", borrowRoutes);

app.get('/',async(req : Request , res : Response)=>{
    res.send(' welcome Library')
})

app.use((req, res, next) => {
  res.status(404).json({
    message: "Route not found",
    success: false,
    error: "Not Found",
  });
});

app.use(errorHandler);

export default app;