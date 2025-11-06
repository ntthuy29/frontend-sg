import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface TodoProps {
    nameBoard: string;
    todoList: string[];
}
const todoData = [
    {
        status: "todo",
        todoList: ["Task 1", "Task 2", "Task 3"]
    },
    {
        status: "inprogress",
        todoList: ["Task 4", "Task 5", "Task 6"]
    },
    {
        status: "done",
        todoList: ["Task 7", "Task 8", "Task 9"]
    }
]



export default function TodoPage(
    { nameBoard, todoList }: TodoProps
) {
    // lấy data todo
    const todoItems = todoData.find(section => section.status === "todo")?.todoList || [];
    // lấy data done
    const doneItems = todoData.find(section => section.status === "done")?.todoList || [];
    // lay data inprogress
    const inProgressItems = todoData.find(section => section.status === "inprogress")?.todoList || [];
    return (
        <div>
            <h1 className="text-3xl font-bold p-4">{nameBoard}</h1>
            <Card className="todo-card">
                <CardHeader>
                    <h2 className="text-xl font-semibold mb-2">Todo</h2>
                </CardHeader>
                {
                    todoData.map((todoSection) => {
                        if (todoSection.status === "todo") {
                            return todoSection.todoList.map((task) => (
                                <Card key={task} className="mb-2 p-2 border rounded">
                                    <p>{task}</p>
                                </Card>
                            ))
                        }


                    }
                    )}

            </Card>
            <Card className="todo-card">
                <CardHeader>
                    <h2 className="text-xl font-semibold mb-2">In Progress</h2>
                </CardHeader>
                {
                    todoData.map((todoSection) => {
                        if (todoSection.status === "inprogress") {
                            return todoSection.todoList.map((task) => (
                                <Card key={task} className="mb-2 p-2 border rounded">
                                    <p>{task}</p>
                                </Card>
                            ))
                        }


                    }
                    )}

            </Card>
            <Card className="todo-card">
                <CardHeader>
                    <h2 className="text-xl font-semibold mb-2">Done</h2>
                </CardHeader>
                {
                    todoData.map((todoSection) => {
                        if (todoSection.status === "done") {
                            return todoSection.todoList.map((task) => (
                                <Card key={task} className="mb-2 p-2 border rounded">
                                    <p>{task}</p>
                                </Card>
                            ))
                        }


                    }
                    )}

            </Card>
        </div >
    )





}