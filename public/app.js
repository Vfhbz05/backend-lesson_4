document.addEventListener('click', event => {
    if(event.target.dataset.type === 'remove'){
        const id = event.target.dataset.id

       remove(id).then(() => {
        event.target.closest('li').remove()
       })
    } else if(event.target.dataset.type === 'edit'){
        const id = event.target.dataset.id
        const li = event.target.closest('li')
        const span = li.querySelector('span')
        const oldTitle = span.textContent
        
        const newTitle = prompt('Введите новое название заметки', oldTitle)
        
        if(newTitle && newTitle.trim() !== ''){
            try{
                update(id, newTitle)
                span.textContent = newTitle
            } catch(err){
                console.error('Ошибка обновления:', err)
            }
        }
    }
})

async function remove(id){
    await fetch(`/${id}`, {method: 'DELETE'})
}

async function update(id, newTitle){
    await fetch(`/${id}`, {
        method: 'PUT',
        headers:{'Content-Type': 'application/json'},
        body: JSON.stringify({ title: newTitle })
    })
}
