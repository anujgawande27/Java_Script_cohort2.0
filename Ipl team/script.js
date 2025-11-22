let arr = [
    {
        team: 'CSK',
        Captain: 'Rituraj Gaikwad',
        trophy: '5',
        primary: 'yellow',
        secondry: 'rgb(179, 155, 22)'
    },
    {
        team: 'RCB',
        Captain: 'Rajat Patidar',
        trophy: '1',
        primary: 'red',
        secondry: 'darkblue'
    },
    {
        team: 'MI',
        Captain: 'Hardik Pandya',
        trophy: '5',
        primary: 'blue',
        secondry: 'white'
    },
    {
        team: 'SRH',
        Captain: 'Pat Cummins',
        trophy: '1',
        primary: 'rgb(235, 94, 43)',
        secondry: 'black'
    },
    {
        team: 'RR',
        Captain: 'Sanju Samson',
        trophy: '2',
        primary: 'Pink',
        secondry: 'navi'
    },
    {
        team: 'PK',
        Captain: 'Shreyas Iyer',
        trophy: '0',
        primary: 'Red',
        secondry: 'white'
    },
    {
        team: 'DC',
        Captain: 'Axar Patel',
        trophy: '0',
        primary: 'Blue',
        secondry: 'red'
    },
    {
        team: 'KKR',
        Captain: 'Eoin Morgan',
        trophy: '3',
        primary: 'purple',
        secondry: 'gold'
    }];

let btn = document.querySelector('button');
let box = document.querySelector('#box');
let h1 = document.querySelector('main #box h1');
let h2 = document.querySelector('h2');
let h3 = document.querySelector('h3');
let img = document.querySelector('#im');
let main = document.querySelector('main');

btn.addEventListener('click',function() {
    let num = Math.floor(Math.random()*arr.length);
    h1.innerHTML = arr[num].team;
    h2.innerHTML = arr[num].Captain;
    h3.innerHTML = arr[num].trophy;
    box.style.backgroundColor = arr[num].primary;
    main.style.backgroundColor = arr[num].secondry;
    if(arr[num].team === 'CSK') {
        img.style.backgroundImage = "url('https://bsmedia.business-standard.com/_media/bs/img/article/2025-04/09/full/1744179298-3649.jpg?im=FeatureCrop,size=(826,465)')"
    }
    if(arr[num].team === 'MI') {
        img.style.backgroundImage = "url('https://static.toiimg.com/thumb/msid-118305903,width-400,resizemode-4/118305903.jpg')";
    }
    if(arr[num].team === 'RCB') {
        img.style.backgroundImage = "url('https://www.benefitnews24.com/_next/image?url=https%3A%2F%2Fibp-benefits.s3.ap-south-1.amazonaws.com%2Fprod%2Fnews%2FimageUrl_0823a27a-52e3-4bba-995a-48977c03f35d.png&w=1920&q=75')"
    }
    if(arr[num].team === 'RR') {
        img.style.backgroundImage = "url('https://images.moneycontrol.com/static-mcnews/2024/10/20241031131705_Sports-desk-Wire-image-2024-10-31T184656.652.jpg?impolicy=website&width=770&height=431')"
    }
    if(arr[num].team === 'SRH') {
        img.style.backgroundImage = "url('https://img.ipl.com/upload/20250308/8339aba945cc17f0e080498802068627.webp')"
    }
    if(arr[num].team === 'PK') {
        img.style.backgroundImage = "url('https://bsmedia.business-standard.com/_media/bs/img/article/2025-05/01/full/1746074590-6417.jpg?im=FeatureCrop,size=(803,452)')"
    }
    if(arr[num].team === 'DC') {
        img.style.backgroundImage = "url('https://c.ndtvimg.com/2024-05/5tb665g_delhi-capitals-bcci_625x300_08_May_24.jpg?im=FitAndFill,algorithm=dnn,width=806,height=605')"
    }
    if(arr[num].team === 'KKR') {
        img.style.backgroundImage = "url('https://c.ndtvimg.com/2024-05/f1698aj_kkr-bcci_625x300_27_May_24.jpg?im=FeatureCrop,algorithm=dnn,width=1200,height=738')"
    }
})