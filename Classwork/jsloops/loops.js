let games = ['GTA 6', 'FC 27', 'Elden Ring']

for(let g = 0; g<3; g++){
    document.getElementById('games').innerHTML += '<li>' +games[g]+ '</li>';
}

for(let g = 0; g<games.length; g++){
    document.getElementById('games').innerHTML += '<li>' +games[g]+ '</li>';
}