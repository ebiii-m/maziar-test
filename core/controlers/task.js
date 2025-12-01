const taskService = require("../services/task.service");
const { createTaskSchema, updateTaskSchema } = require("../validation/task");

class TaskController {

    async create(req, res) {
        try {
            // Validation
            const { error } = createTaskSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    error: error.details[0].message
                });
            }

            const task = await taskService.newTask(req.body);

            return res.status(201).json({
                success: true,
                message: "Task created successfully",
                data: task
            });

        } catch (e) {
            return res.status(400).json({
                success: false,
                error: e.message
            });
        }
    }

    async done(req, res) {
        try {
            const { name } = req.params;

            if (!name)
                return res.status(400).json({ success: false, error: "Name is required" });

            const result = await taskService.doneTask(name);

            return res.json({
                success: true,
                message: "Task marked as done",
                done: result
            });

        } catch (e) {
            return res.status(400).json({
                success: false,
                error: e.message
            });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;

            // Validation
            const { error } = updateTaskSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    error: error.details[0].message
                });
            }

            const updated = await taskService.updateTask(req.body, id);

            return res.json({
                success: true,
                message: "Task updated successfully",
                updated
            });

        } catch (e) {
            return res.status(400).json({
                success: false,
                error: e.message
            });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;

            if (!id)
                return res.status(400).json({ success: false, error: "ID is required" });

            const deleted = await taskService.deleteTask(id);

            return res.json({
                success: true,
                message: "Task deleted successfully",
                deleted
            });

        } catch (e) {
            return res.status(400).json({
                success: false,
                error: e.message
            });
        }
    }
}

module.exports = new TaskController();
