import { isCancel, outro, select } from "@clack/prompts";
import { createTaskMenu } from "./create.js";
import { listTaskMenu } from "./list.js";

export async function mainMenu() {
    const option = await select({
        message: "Escolha a opção desejada: ",
        options: [
            { label: "Criar nova tarefa", value: "create" },
            { label: "Listar tarefas", value: "list" },
            { label: "Sair", value: "end" }
        ]
    })
    if (isCancel(option)) return;

    switch (option) {
        case "create":
            await createTaskMenu()
            return
        case "list":
            await listTaskMenu()
            return
        default:
            outro("Fim do programa.")
    }
}