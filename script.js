    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    let tasks = [];

    function renderTasks() {
      taskList.innerHTML = '';
      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.done) span.classList.add('done');

        const actions = document.createElement('div');
        actions.classList.add('actions');

       const addBtn = document.createElement('button');
        addBtn.textContent = task.done ? 'Desmarcar' : 'Concluir';
        addBtn.classList.add('doneBtn');
        addBtn.onclick = () => {
          tasks[index].done = !tasks[index].done;
          renderTasks();
        };

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Editar';
        editBtn.classList.add('editBtn');
        editBtn.onclick = () => {
          const novoTexto = prompt('Edite a tarefa:', task.text);
          if (novoTexto) {
            tasks[index].text = novoTexto;
            renderTasks();
          }
        };

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';
        deleteBtn.classList.add('deleteBtn');
        deleteBtn.onclick = () => {
          tasks.splice(index, 1);
          renderTasks();
        };

        actions.appendChild(addBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);
        taskList.appendChild(li);
      });
    }

    addBtn.onclick = () => {
      const text = taskInput.value.trim();
      if (text) {
        tasks.push({ text, done: false });
        taskInput.value = '';
        renderTasks();
      }
    };