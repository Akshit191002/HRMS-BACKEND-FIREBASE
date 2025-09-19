import express from "express";
import * as payslipController from '../controller/payslip'
import { authenticateFirebaseUser } from "../../../auth/middlewares/authenticateFirebaseUser";


const route = express.Router()

route.post('/addDefault', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const component = await payslipController.addDefaultComponent(req.body)
        res.json(component);
    } catch (error) {
        next(error)
    }
});

route.post('/structure', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const component = await payslipController.addStructure(req.body)
        res.json(component);
    } catch (error) {
        next(error)
    }
});

route.post('/addComponent/:id', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const component = await payslipController.addComponent(req.body, req.params.id)
        res.json(component);
    } catch (error) {
        next(error)
    }
});

route.get('/structure', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const structures = await payslipController.getAllStructure()
        res.json(structures);
    } catch (error) {
        next(error)
    }
})

route.patch('/structure/:id', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const structures = await payslipController.editStructure(req.params.id, req.body)
        res.json(structures);
    } catch (error) {
        next(error)
    }
})

route.get('/component/:id', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const component = await payslipController.getComponent(req.params.id)
        res.json(component);
    } catch (error) {
        next(error)
    }
})

route.patch('/component/:id', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const structures = await payslipController.editComponent(req.params.id, req.body)
        res.json(structures);
    } catch (error) {
        next(error)
    }
})

route.delete('/component/:id', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const structures = await payslipController.deleteComponent(req.params.id)
        res.json(structures);
    } catch (error) {
        next(error)
    }
})

route.delete('/structure/:id', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const structures = await payslipController.deleteStructure(req.params.id)
        res.json(structures);
    } catch (error) {
        next(error)
    }
})

route.get('/structureName', authenticateFirebaseUser, async (req, res, next) => {
    try {
        const structures = await payslipController.getStructureName()
        res.json(structures);
    } catch (error) {
        next(error)
    }
})

export default route;