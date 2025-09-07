//import { pool } from '../helper/db.js';
import { auth } from '../helper/auth.js';
import { Router } from 'express'
import { getTasks, postTask, deleteTaskById } from '../controllers/TaskController.js';

const router = Router();

router.get("/", getTasks);
router.post('/create', auth, postTask);
router.delete('/delete/:id', auth, deleteTaskById);

/*

// Get all tasks
router.get('/', (req, res) => {
    //const pool = openDb();
    pool.query('SELECT * FROM task', (err, result) => {
        if (err) {
            return next (err);
        }
        res.status(200).json(result.rows || []);
    });
});
*/

/*
// Create a new task
router.post('/create', auth,(req, res, next) => {
    //const pool = openDb();
    const { task } = req.body;
    if (!task) {
        return next (err);
    }
    pool.query('INSERT INTO task (description) VALUES ($1) RETURNING *', [task.description], 
        (err, result) => {
            if (err) {
                return next (err);
            }
            res.status(201).json({id: result.rows[0].id, description: task.description});
        });
});
*/

/*
// Delete a task by ID
router.delete('/delete/:id', auth,(req, res, next) => {
    //const pool = openDb();
    const { id } = req.params;

    console.log(`Deleting task with id: ${id}`);

    pool.query('DELETE FROM task WHERE id = $1', 
        [id], (err, result) => {
            if (err) {
                return next (err);
            } 
            if (result.rowCount === 0) {
                const error = new Error('Task not found');
                error.status = 404;
                return next (error);
                //res.status(404).json({ error: 'Task not found' });
            }
            res.status(200).json({id:id});
        });
});
*/

export default router;