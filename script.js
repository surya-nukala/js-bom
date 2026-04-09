var Ctime=document.querySelector('#Ctime')
var Cdate=document.querySelector('#Cdate')
var Cday=document.querySelector('#Cday')
function time(){
    setInterval(()=>{
        let hr,sec,min,status
        date=new Date().toLocaleDateString()
        Cdate.innerHTML=date
        const days=['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday','Friday','Saturday']
        Cday.innerHTML=days[new Date().getDay()]
        hr=new Date().getHours()
        sec=new Date().getSeconds()
        min=new Date().getMinutes()
        status= hr>12?'PM':'AM'
        sec=10>sec?'0'+sec:sec
        min=10>min?'0'+min:min
        hr=10>hr?'0'+hr:hr
        str=`${hr} : ${min} : ${sec} ${status}`
        Ctime.innerHTML=str         
},1000)
}
time()