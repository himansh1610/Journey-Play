import { Router, type IRouter } from "express";
import healthRouter from "./health";
import operatorsRouter from "./operators";
import routesRouter from "./routes-api";
import journeysRouter from "./journeys";
import ticketsRouter from "./tickets";
import contentRouter from "./content";
import businessesRouter from "./businesses";
import adsRouter from "./ads";
import sessionsRouter from "./sessions";
import analyticsRouter from "./analytics";
import plansRouter from "./plans";
import recommendationsRouter from "./recommendations";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(healthRouter);
router.use(operatorsRouter);
router.use(routesRouter);
router.use(journeysRouter);
router.use(ticketsRouter);
router.use(contentRouter);
router.use(businessesRouter);
router.use(adsRouter);
router.use(sessionsRouter);
router.use(analyticsRouter);
router.use(plansRouter);
router.use(recommendationsRouter);
router.use(authRouter);

export default router;
