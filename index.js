let btnAdd = document.querySelector(".btnAdd")
let btnAnal = document.querySelector(".btnAnal")
let btnReset = document.querySelector(".btnReset")
let input = document.querySelector("input")
let arr = []
let storeMarks = []
let content = document.querySelector(".content")
let removePara = document.querySelector(".remove")
let count = 1
function ForaddBtn(){
    
    let div = document.createElement("div")
    div.setAttribute("class","For-add-Btn")
    content.appendChild(div)

    let studentMarks = document.createElement("pre")
    studentMarks.setAttribute("class","marks")
    div.appendChild(studentMarks)
    studentMarks.innerText = `student ${count++} :`

    let marks = document.createElement("pre")
    marks.setAttribute("class","mark")
    div.appendChild(marks)
    marks.innerText = input.value

    arr.push(div)
    console.log(arr)
    storeMarks.push(Number(input.value));


}
btnAdd.addEventListener("click",()=>{
    if(input.value<=0||input.value>100||input.value== ""){
        alert("frist enter number properly")
    }else{
        p = document.querySelector(".remove")
        p.innerText = ""
        removePara.innerText = ""
        ForaddBtn()
        input.value = ""
        console.log(storeMarks);    
    }
})




function marksAnalyse(){

    let existingBigDiv = document.querySelector(".big-div");
    if (existingBigDiv) {
        existingBigDiv.remove();
    }



    let bigDiv = document.createElement("div")
    bigDiv.setAttribute("class","big-div")
    content.after(bigDiv)

    let h1forbigdiv = document.createElement("h1")
    h1forbigdiv.setAttribute("class","h1forbigdiv")
    bigDiv.appendChild(h1forbigdiv)
    h1forbigdiv.innerText = "Analysis Results"

    let BasicStatisticsDIV = document.createElement("div")
    BasicStatisticsDIV.setAttribute("class","BasicStatisticsDIV")
    bigDiv.appendChild(BasicStatisticsDIV)

    let h3 = document.createElement("h3")
    h3.setAttribute("class","h-3")
    BasicStatisticsDIV.appendChild(h3)
    h3.innerText = "Basic Statistics"
    
    let TotalGrade = document.createElement("div")
    TotalGrade.setAttribute("class","TotalGrade")
    BasicStatisticsDIV.appendChild(TotalGrade)
    TotalGrade.innerHTML = `<p>Total grades: </p> <p>${storeMarks.length} </p> `



    let max = storeMarks.reduce((prev,curr)=>{
    return prev > curr ? prev : curr;
    })
    console.log(max);


    let HighestGrade = document.createElement("div")
    HighestGrade.setAttribute("class","HighestGrade")
    BasicStatisticsDIV.appendChild(HighestGrade)
    HighestGrade.innerHTML = `<p> Highest Grade :</p> <p>${max} </p> `

    let min = storeMarks.reduce((prev,curr)=>{
    return prev < curr ? prev : curr;
    })
    console.log(min);


    let LowestGrade = document.createElement("div")
    LowestGrade.setAttribute("class","LowestGrade")
    BasicStatisticsDIV.appendChild(LowestGrade)
    LowestGrade.innerHTML = `<p> Lowest Grade :</p> <p>${min} </p> `

    let ave = storeMarks.reduce((prev,curr)=>{
    return prev+curr
    },0)
    let calAve = ave/storeMarks.length
    console.log(ave);


    let AverageGrade = document.createElement("div")
    AverageGrade.setAttribute("class","AverageGrade")
    BasicStatisticsDIV.appendChild(AverageGrade)
    AverageGrade.innerHTML = `<p> Average Grade:</p> <p>${Math.floor(calAve)} </p> `

    let divForSort = document.createElement("div")
    divForSort.setAttribute("class","divForSort")
    BasicStatisticsDIV.after(divForSort)

    let h3ForSort = document.createElement("h3")
    h3ForSort.setAttribute("class","h-3")
    divForSort.appendChild(h3ForSort)
    h3ForSort.innerText = "Sorted Grades (Low to High)"
    

    let sortedMarks = [...storeMarks].sort((a, b) => a - b);
    console.log("hi",sortedMarks);
    
    sortedMarks.forEach((mark, index) => {
    let sort = document.createElement("h2")
    sort.setAttribute("class", "new2")
    divForSort.appendChild(sort)
    sort.innerText = `Grade ${index + 1} :${mark}`

})
    let divForPass = document.createElement("div")
    divForPass.setAttribute("class","divForSort")
    divForSort.after(divForPass)

    let h3ForPass = document.createElement("h3")
    h3ForPass.setAttribute("class","h-3")
    divForPass.appendChild(h3ForPass)
    h3ForPass.innerText = "Passing Grades Only (≥ 40)"
    
    let passMarks = storeMarks.filter((val,ind)=>{
        return val>= 40
    })
    console.log(passMarks.length);
    
    let sortedMarks2 = [...passMarks].sort((a, b) => a - b);
    sortedMarks2.forEach((mark, index) => {
    let sort = document.createElement("h2")
    sort.setAttribute("class", "new2")
    divForPass.appendChild(sort)
    sort.innerText = `Pass Grade ${index + 1} :${mark}`
    })


    let passPercentage = (passMarks.length*100)/storeMarks.length
    let passPercent = document.createElement("div")
    passPercent.setAttribute("class","AverageGrade")
    divForPass.appendChild(passPercent)
    passPercent.innerHTML = `<p> Passing Rate:</p> <p>${Math.floor(passPercentage)}%</p> `


    let passAve = passMarks.reduce((prev,curr)=>{
    return prev+curr
    },0)
    let calPassAve = passAve / passMarks.length
    console.log(passAve);

    let PassAverageGrade = document.createElement("div")
    PassAverageGrade.setAttribute("class","AverageGrade")
    divForPass.appendChild(PassAverageGrade)
    PassAverageGrade.innerHTML = `<p> Average Pass Marks:</p> <p>${Math.floor(calPassAve)} </p> `
}


btnAnal.addEventListener("click",()=>{
    if(arr.length > 0){
        marksAnalyse()
        
    }else{
        alert("nothing analyse")
    }
})

btnReset.addEventListener("click",()=>{

     content.innerHTML= ""

     let existingBigDiv = document.querySelector(".big-div");
    if (existingBigDiv) {
        existingBigDiv.remove();
    }
     

    arr = [];
    storeMarks = [];
    count = 1;
    
    let h3new = document.createElement("h3")
    content.appendChild(h3new)
    h3new.innerText = "Current Grades:"

    let p = document.createElement("p")
    p.setAttribute("class","remove")
    content.appendChild(p)
    p.innerText="No grades added yet"
})
