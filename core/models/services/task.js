const Task = require("../task/task");

class TaskServices {
    async newTask(data) {
        try {
            const task = await Task.create(data);
            return task;
        } catch (e) {
            if (e.code === 11000) {
                throw new Error("task already exist");
            }
        }
    }

    async doneTask(name) {
        try {
            const task = await Task.findOne({ name });
            if (!task.is_done) {
                if (await Task.updateOne(
                    { _id: task.id },
                    { $set: { is_done: true } }
                )) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        } catch (e) {
            throw new Error("error in update task status: " + e.message);
        }
    }

    async updateTask(data, id) {
        try {
            if (await Task.updateOne(
                { _id: id },
                { $set: data }
            )) {
                return true;
            } else {
                return false;
            }
        } catch (e) {
            throw new Error("error in updating task: " + e.message);
        }
    }

    async deleteTask(id) {
        try {
            if (await Task.deleteOne({ _id: id })) {
                return true;
            } else {
                return false;
            }
        } catch (e) {
            throw new Error("error in deleting task: " + e.message);
        }
    }
}

module.exports = new TaskServices();