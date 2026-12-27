import { taskManager } from "../manager/tasks.js"
import { isCancel, log, text } from "@clack/prompts"
import { mainMenu } from "./main.js"

export async function createTaskMenu() {
    const name = await text({
        message: "Digite o nome da tarefa",
        validate(input) {
            if (!input.trim()) return "O nome da tarefa não pode ficar vazio"
            if (taskManager.tasks.has(input.trim())) return "Já existe uma tarefa com esse nome"
        }
    })

    if (isCancel(name)) {
        await mainMenu()
        return
    }

    const normalizedName = name.trim()
    const task = {
        name: normalizedName,
        status: "em andamento",
        createdAt: new Date().toISOString()
    }
    taskManager.create(task)
    log.success("Tarefa criada com sucesso")

    setTimeout(() => mainMenu(), 1000)
}