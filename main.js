function getProjects(){
    const urlGitHub = 'https://api.github.com/users/pedrozzneo/repos';
    var loading = document.getElementById('loading');

    fetch(urlGitHub, {
        method: 'GET',
    })
        .then(response => response.json())
        .then((response => {
            loading.style.display = 'none';
            console.log(response);
            showProjects(response);
        }))
        .catch((e) => {
            console.error('Error:', e);
        })
}

function showProjects(projects){
    var listElement = document.getElementById('my-projects-list');

    for(let i=0; i<projects.length; i++){
        let a = document.createElement('a');
        a.href = projects[i]['clone_url'];
        a.target = '_blank';
        a.title = projects[i]['description'];
        let linkText = document.createTextNode(projects[i]['name']);
        a.appendChild(linkText);
        listElement.appendChild(a);
    }
}   
getProjects();