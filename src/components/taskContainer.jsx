import { useEffect, useState } from "react";
import { Footer } from "./footer/footer";
import { Header } from "./header/header";
import { TaskInput } from "./task-input/taskInput";
import { TaskList } from "./taskList/taskList";

export const TaskContainer = () => {

    const [tasksList, setTasksList] = useState([]);

    useEffect(() => {
        const storedTasks = localStorage.getItem("tasksList");
        if (storedTasks) {
            setTasksList(JSON.parse(storedTasks));
        }
    }, []);

    const saveTaskToLocalStorage = (tasks) => {
        localStorage.setItem("tasksList", JSON.stringify(tasks));
    };

    const addTask = (title) => {
        const newTask = {
            id: tasksList.length ? Math.max(...tasksList.map(t => t.id)) + 1 : 1,
            title,
            completed: false,
        };
        const updatedTasks = [...tasksList, newTask];
        setTasksList(updatedTasks);
        saveTaskToLocalStorage(updatedTasks);
    };

    const editTask = (id, completedValue) => {
        const updatedTasks = tasksList.map((task) =>
            task.id === id ? { ...task, completed: completedValue } : task
        );
        setTasksList(updatedTasks);
        saveTaskToLocalStorage(updatedTasks);
    };

    const deleteTask = (id) => {
        // ✅ Fix : ne pas assigner setTasksList() à une variable
        const updatedTasks = tasksList.filter((task) => task.id !== id);
        setTasksList(updatedTasks);
        saveTaskToLocalStorage(updatedTasks);
    };

    const getTaskCount = () => {
        const completedTask = tasksList.filter((task) => task.completed).length;
        const incompletedTask = tasksList.length - completedTask;
        return { completedTask, incompletedTask };
    };

    const { completedTask, incompletedTask } = getTaskCount();

    return (
        <main>
            <Header />
            <TaskInput addTask={addTask} />
            <TaskList
                tasksList={tasksList}
                editTask={editTask}
                deleteTask={deleteTask}
                incompletedTask={incompletedTask}
            />
            <Footer completedTask={completedTask} />
        </main>
    );
};