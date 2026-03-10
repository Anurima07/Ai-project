function generateSolved(size){
    let arr=[];
    for(let i=1;i<size*size;i++) arr.push(i);
    arr.push(null);
    return arr;
}

function getValidMoves(state,size){
    let empty=state.indexOf(null);
    let row=Math.floor(empty/size);
    let col=empty%size;
    let moves=[];
    if(col>0) moves.push(empty-1);
    if(col<size-1) moves.push(empty+1);
    if(row>0) moves.push(empty-size);
    if(row<size-1) moves.push(empty+size);
    return moves;
}

function shuffleByDepth(state,size,depth){
    let arr=[...state];
    for(let i=0;i<depth;i++){
        let moves=getValidMoves(arr,size);
        let rand=moves[Math.floor(Math.random()*moves.length)];
        [arr[arr.indexOf(null)],arr[rand]]=[arr[rand],arr[arr.indexOf(null)]];
    }
    return arr;
}

function isSolved(state){
    for(let i=0;i<state.length-1;i++){
        if(state[i]!==i+1) return false;
    }
    return true;
}

function calculateHeuristic(state,size){
    let distance=0;
    state.forEach((tile,index)=>{
        if(tile!==null){
            let correctIndex=tile-1;
            let currentRow=Math.floor(index/size);
            let currentCol=index%size;
            let targetRow=Math.floor(correctIndex/size);
            let targetCol=correctIndex%size;
            distance+=Math.abs(currentRow-targetRow)+
                      Math.abs(currentCol-targetCol);
        }
    });
    return distance;
}