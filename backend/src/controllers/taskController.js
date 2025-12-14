const prisma = require('../utils/prisma');

exports.getAllTasks = async (req, res) => {
    try {
        // If admin, return all tasks. If user, return only their tasks.
        const where = req.user.role === 'ADMIN' ? {} : { userId: req.user.id };
        const tasks = await prisma.task.findMany({ where });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

exports.createTask = async (req, res) => {
    const { title, description } = req.body;
    try {
        const task = await prisma.task.create({
            data: {
                title,
                description,
                userId: req.user.id,
            },
        });
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

exports.updateTask = async (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;

    try {
        const task = await prisma.task.findUnique({ where: { id: parseInt(id) } });

        if (!task) return res.status(404).json({ error: 'Task not found' });

        // Check ownership or admin role
        if (task.userId !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Not authorized' });
        }

        const updatedTask = await prisma.task.update({
            where: { id: parseInt(id) },
            data: { title, description, status },
        });
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

exports.deleteTask = async (req, res) => {
    const { id } = req.params;

    try {
        const task = await prisma.task.findUnique({ where: { id: parseInt(id) } });

        if (!task) return res.status(404).json({ error: 'Task not found' });

        if (task.userId !== req.user.id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Not authorized' });
        }

        await prisma.task.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Task deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};
