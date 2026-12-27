import chalk from "chalk";
import { taskManager } from "../manager/tasks.js";
import { isCancel, log, select, text } from "@clack/prompts";
import { listTaskMenu } from "./list.js";

export async function updateTaskMenu(taskName) {
    const task = taskManager.tasks.get(taskName)
    if (!task) {
        log.error("Tarefa não encontrada")
        await listTaskMenu()
        return
    }

    const formattedDate = new Date(task.createdAt).toLocaleString()
    const status = taskManager.colorStatus(task.status)

    log.info([
        `Tarefa: ${task.name}`,
        `Status: ${status}`,
        `Criada em: ${chalk.bgGray(formattedDate)}`
    ].join("\n"))

    const selected = await select({
        message: "Selecione o que deseja fazer",
        options: [
            { label: "Alterar nome", value: "name" },
            { label: "Alterar status", value: "status" },
            { label: "Deletar", value: "delete" },
            { label: "Voltar", value: "back" }
        ]
    })

    if (isCancel(selected)) {
        await listTaskMenu()
        return
    }

    switch (selected) {
        case "delete": {
            taskManager.tasks.delete(taskName)
            taskManager.save()
            log.success("Tarefa removida")
            await listTaskMenu()
            return
        }
        case "back": {
            await listTaskMenu()
            return
        }
        case "name": {
            const newTaskName = await text({
                message: "Digite o novo nome da tarefa",
                validate(input) {
                    const normalizedName = input.trim()
                    if (!normalizedName) return "O nome da tarefa não pode ficar vazio"
                    if (normalizedName !== taskName && taskManager.tasks.has(normalizedName)) {
                        return "Já existe uma tarefa com esse nome"
                    }
                }
            })
            if (isCancel(newTaskName)) {
                await updateTaskMenu(taskName)
                return
            }

            const normalizedName = newTaskName.trim()
            taskManager.tasks.delete(taskName)
            const updatedTask = { ...task, name: normalizedName }
            taskManager.tasks.set(normalizedName, updatedTask)
            taskManager.save()
            await updateTaskMenu(normalizedName)
            return
        }
        case "status": {
            const taskStatus = ["em andamento", "concluída", "cancelada"]
            const options = taskStatus
                .filter(option => option !== task.status)
                .map(option => ({ label: option, value: option }))

            const newStatus = await select({
                message: "Selecione o novo status da tarefa",
                options
            })

            if (isCancel(newStatus)) {
                await updateTaskMenu(taskName)
                return
            }

            taskManager.tasks.set(taskName, { ...task, status: newStatus })
            taskManager.save()
            await updateTaskMenu(taskName)
            return
        }
    }
}