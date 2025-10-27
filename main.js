// let total =document.getElementById('total');
// let price =document.getElementById('price');
// let taxes =document.getElementById('taxes');
// let discount =document.getElementById('discount');
// let ads =document.getElementById('ads');
// let title =document.getElementById('title');
// let submit =document.getElementById('submit')
// let category =document.getElementById('category');
// let count =document.getElementById('count');
// let mood ='create';
// let tmp;
//  function getTotal(){
//     if(price.value !=''){
//         let result =(+price.value+ +taxes.value+ +ads.value)-discount.value
//         total.innerHTML =result;
//         total.style.background ='#040';
        

//     }else{
//         total.innerHTML ='';
//         total.style.background ='rgb(231, 45, 45)';

        


//     }
//  }





//  let dataPro;
//  if(localStorage.product != null){
//    dataPro =JSON.parse(localStorage.product)
// }else{
//    dataPro =[];
// }
// document.addEventListener("DOMContentLoaded", function () {
//    let inputs = document.querySelectorAll("input");

//    inputs.forEach((input, index) => {
//        input.addEventListener("keydown", function (event) {
//            if (event.key === "Enter") {
//                event.preventDefault();

//                let nextInput = inputs[index + 1];
               
//                if (nextInput) {
//                    nextInput.focus();
//                }
//            }
//        });
//     });
// });





//  submit.onclick = function(){
    
//     let newPro= {
//       title:title.value.toLowerCase(),
//         price:price.value,
//         taxes:taxes.value,
//         ads:ads.value,
//         discount:discount.value,
//         total:total.innerHTML,
//         count:count.value,
//         category:category.value.toLowerCase(),
//     }
        
// if(title.value != ''&&price.value !=''&&category.value!=''&&newPro.count<101){
//    if(mood ==='create'){
//       if(newPro.count >1){
//          for(let i =0;i<newPro.count;i++){
//             dataPro.push(newPro);

//          }

//          }else{
//             dataPro.push(newPro);


//        }

//     }else{
//       dataPro[tmp]=newPro;
//       mood ='create'
//       submit.innerHTML ='create';
//       count.style.display='block'

//     }
//     clearData()

// }


    
//        localStorage.setItem('product',    JSON.stringify(dataPro) )

       
      
       
//        showData()

       
//  }
 
 

 
 
// function clearData(){
//    title.value ='';
//    price.value ='';
//    taxes.value='';
//    ads.value='';
//    discount.value='';
//    total.innerHTML='';
//    count.value='';
//    category.value='';
   
// }
// function showData(){
//    getTotal()
//    let table ='';
//    for( let i=0;i <dataPro.length;i++){
//       table +=`
      
//       <tr>
//       <td>${i+1}</td>
//          <td>${dataPro[i].title}</td>
//          <td>${dataPro[i].price}</td>
//          <td>${dataPro[i].taxes}</td>
//          <td>${dataPro[i].ads}</td>
//          <td>${dataPro[i].discount}</td>
//          <td>${dataPro[i].total}</td>
//          <td>${dataPro[i].category}</td>
//          <td><button onclick="updateData(${i})" id="update">update</td>
//                   <td><button onclick ="deleteData(${i})" id="delete">delete</td>

                  

      
//          </tr>
      
      
      
      
      
      
//       `;


//    }
      
         
         
         
//    document.getElementById('tbody').innerHTML = table;
//    let btnDelete =document.getElementById('deleteAll');
//    if(dataPro.length >0){
//       btnDelete .innerHTML =`
//       <button onclick ="deleteAll()">deleteAll(${dataPro.length})</button>
      
      
      
      
//       `
//    }else{
//       btnDelete.innerHTML ='';
//    }

      
      
     
//    }

//    showData()

// function deleteData(i){
//    dataPro.splice(i,1);
//    localStorage.product =JSON.stringify(dataPro)
//    showData()
// }  
// function deleteAll(){
//    showConfirm()
//    localStorage.clear()
//    dataPro.splice(0)
//    showData()
  
// }


// function updateData(i){
//    title.value =dataPro[i].title;
//    price.value =dataPro[i].price;
//    taxes.value =dataPro[i].taxes;
//    ads.value =dataPro[i].ads;
//    discount.value =dataPro[i].discount;
//    getTotal()
//    count.style,display ='none'
//    category.value =dataPro[i].category;
//    submit.innerHTML = 'update'
//    mood ='update';
//    tmp =i;
//    scroll({
//       top:0,
//       behavior:"smooth",
//    })

// }      
// let searchMood ='title';


// function getSearchMood(id)
// {
//    let search =document.getElementById('search');
//    if (id === 'searchTitle'){
//       searchMood ='title';
      
//    }else{
//       searchMood ='category'
      
//    }
// search.placeholder ='search By'+' ' +searchMood;

// search.focus()
// search.value ='';
// showData()
// }
// function searchData(value)
// {
//    let table ='';
//    if(searchMood == 'title')
//    {
//       for(let i =0;i<dataPro.length;i++){
//          if(dataPro[i].title.includes(value.toLowerCase())){
//             table +=`
      
//             <tr>
//             <td>${i}</td>
//                <td>${dataPro[i].title}</td>
//                <td>${dataPro[i].price}</td>
//                <td>${dataPro[i].taxes}</td>
//                <td>${dataPro[i].ads}</td>
//                <td>${dataPro[i].discount}</td>
//                <td>${dataPro[i].total}</td>
//                <td>${dataPro[i].category}</td>
//                <td><button onclick="updateData(${i})" id="update">update</td>
//                         <td><button onclick ="deleteData(${i})" id="delete">delete</td>
      
                        
      
            
//                </tr>
            
            
            
            
            
            
//             `;
      
            

//          }

//       }

//    }else{
//       for(let i =0;i<dataPro.length;i++){
//          if(dataPro[i].category.includes(value)){
//             table +=`
      
//             <tr>
//             <td>${i}</td>
//                <td>${dataPro[i].title}</td>
//                <td>${dataPro[i].price}</td>
//                <td>${dataPro[i].taxes}</td>
//                <td>${dataPro[i].ads}</td>
//                <td>${dataPro[i].discount}</td>
//                <td>${dataPro[i].total}</td>
//                <td>${dataPro[i].category}</td>
//                <td><button onclick="updateData(${i})" id="update">update</td>
//                         <td><button onclick ="deleteData(${i})" id="delete">delete</td>
      
                        
      
            
//                </tr>
            
            
            
            
            
            
//             `;
      
            

//          }

//       }

//    }
//    document.getElementById('tbody').innerHTML = table;


// }


























































let total = document.getElementById('total');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let discount = document.getElementById('discount');
let ads = document.getElementById('ads');
let title = document.getElementById('title');
let submit = document.getElementById('submit');
let category = document.getElementById('category');
let count = document.getElementById('count');
let mood = 'create';
let tmp;

// ✅ دالة حساب الإجمالي
function getTotal() {
  if (price.value != '') {
    let result =
      (+price.value || 0) +
      (+taxes.value || 0) +
      (+ads.value || 0) -
      (+discount.value || 0);
    total.innerHTML = result;
    total.style.background = '#040';
  } else {
    total.innerHTML = '';
    total.style.background = 'rgb(231, 45, 45)';
  }
}

// ✅ تحميل البيانات من localStorage
let dataPro;
if (localStorage.product != null) {
  dataPro = JSON.parse(localStorage.product);
} else {
  dataPro = [];
}

// ✅ التنقل بين الخانات بالـ Enter
document.addEventListener('DOMContentLoaded', function () {
  let inputs = document.querySelectorAll('input');

  inputs.forEach((input, index) => {
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        let nextInput = inputs[index + 1];
        if (nextInput) {
          nextInput.focus();
        }
      }
    });
  });
});

// ✅ إنشاء منتج
submit.onclick = function () {
  let newPro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };

  if (
    title.value != '' &&
    price.value != '' &&
    category.value != '' &&
    newPro.count < 101
  ) {
    if (mood === 'create') {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mood = 'create';
      submit.innerHTML = 'create';
      count.style.display = 'block';
    }

    clearData();
  }

  localStorage.setItem('product', JSON.stringify(dataPro));
  showData();
};

// ✅ مسح الخانات
function clearData() {
  title.value = '';
  price.value = '';
  taxes.value = '';
  ads.value = '';
  discount.value = '';
  total.innerHTML = '';
  count.value = '';
  category.value = '';
}

// ✅ عرض البيانات
function showData() {
  getTotal();
  let table = '';

  for (let i = 0; i < dataPro.length; i++) {
    table += `
      <tr>
        <td>${i + 1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updateData(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>`;
  }

  document.getElementById('tbody').innerHTML = table;

  let btnDelete = document.getElementById('deleteAll');
  if (dataPro.length > 0) {
    btnDelete.innerHTML = `
      <button type="button" onclick="deleteAll()">Delete All (${dataPro.length})</button>
    `;
  } else {
    btnDelete.innerHTML = '';
  }
}

showData();

// ✅ حذف منتج واحد
function deleteData(i) {
  dataPro.splice(i, 1);
  localStorage.setItem('product', JSON.stringify(dataPro));
  showData();
}

// ✅ حذف الكل (تم إصلاحها ✅)
function deleteAll() {
  if (!dataPro || dataPro.length === 0) return;

  if (confirm('Are you sure you want to delete all products?')) {
    dataPro.length = 0;
    localStorage.removeItem('product');
    showData();
  }
}

// ✅ تحديث منتج
function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  getTotal();
  count.style.display = 'none';
  category.value = dataPro[i].category;
  submit.innerHTML = 'update';
  mood = 'update';
  tmp = i;

  scroll({
    top: 0,
    behavior: 'smooth',
  });
}

// ✅ البحث
let searchMood = 'title';

function getSearchMood(id) {
  let search = document.getElementById('search');
  if (id === 'searchTitle') {
    searchMood = 'title';
  } else {
    searchMood = 'category';
  }

  search.placeholder = `Search by ${searchMood}`;
  search.focus();
  search.value = '';
  showData();
}

function searchData(value) {
  let table = '';
  value = value.toLowerCase();

  if (searchMood == 'title') {
    for (let i = 0; i < dataPro.length; i++) {
      if (dataPro[i].title.includes(value)) {
        table += `
          <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
          </tr>`;
      }
    }
  } else {
    for (let i = 0; i < dataPro.length; i++) {
      if (dataPro[i].category.includes(value)) {
        table += `
          <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
          </tr>`;
      }
    }
  }

  document.getElementById('tbody').innerHTML = table;
}
