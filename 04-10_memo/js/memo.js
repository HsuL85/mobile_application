"use strict";
//mp3 sound


window.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザは Local Storage技能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
      selectTable();
    }
  },
  false
);


// =================================
// MP3 SOUND - ADDITION ONLY
// =================================

document.addEventListener("DOMContentLoaded", function () {

  const sound = {

   success : new Audio("sound/success.mp3"),
    delete: new Audio("sound/delete.mp3"),
    information: new Audio("sound/infor.mp3"),
    question: new Audio("sound/question.mp3")
  };

  function playSound(name) {
    if (sound[name]) {
      sound[name].currentTime = 0;
      sound[name].play().catch(function(error) {
        console.log("Sound playback error:", error);
      });
    }
  }

  document.getElementById("save").addEventListener("click", function() {
    playSound("success");
  });

  document.getElementById("del").addEventListener("click", function() {
    playSound("delete");
  });

  document.getElementById("allClear").addEventListener("click", function() {
    playSound("question");
  });

  document.getElementById("select").addEventListener("click", function() {
    playSound("information");
  });

document.getElementById("table1").addEventListener("click", function(e) {
  if (e.target.classList.contains("trash")){
    playSound("delete");
  }
});
document.addEventListener("click", function(e) {

  if (e.target.closest(".swal2-confirm")) {
    playSound("success");
  }

  if (e.target.closest(".swal2-cancel")) {
    playSound("delete");
  }

});
});


function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      if (key == "" || value == "") {
        Swal.fire({
          imageUrl: 'img/question.jpg',
        imageWidth: 100,
        imageHeight: 100,
          
          title: "Memo app"
         , html: "Key,Memoはいずれも必須です。"
         , type: "warning"
         ,color : "#b22222"
         , allowOutsideClick: false ,
        });
        return;
        
      } else {
       
        let w_msg = "LocalStorageに\n" + key + " " + value + "\nを保存しますか？";
  
        Swal.fire({
          imageUrl: 'img/question.jpg',
          imageWidth: 100,
          imageHeight: 100,

          title: "Memo app"
         , html: w_msg
         , type: "question"
        
         ,showCancelButton : true

        }).then(function(result) {
          if(result.value === true){
           
            localStorage.setItem(key,value);
            
            viewStorage();
            let w_msg = "LocalStorageに\n" + key + " " + value + "\nを保存（ほぞん）しました。";
            Swal.fire({
              imageUrl: 'img/success.jpg',
              imageWidth: 100,
              imageHeight: 100,
              title: "Memo app"
             , html: w_msg
             , type: "success"
             
             , allowOutsideClick: false

          } );
           document.getElementById("textKey").value = "";
              document.getElementById("textMemo").value = "";
        }
      });
    }
  },false
);
};

//del
function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;
      w_cnt =selectCheckBox("del");
      if (w_cnt >= 1){
        let w_msg = "LocalStorageから選択されている" + w_cnt+  "件を削除(delete)しますか？";
        Swal.fire({
          imageUrl: 'img/question.jpg',
          imageWidth: 100,
          imageHeight: 100,
          title: "Memo app"
         , html: w_msg
         , type: "question"
         ,  showCancelButton : true ,
        }).then(function(result){
          if (result.value) {
            for(let i = 0;i < chkbox1.length; i++){
              if(chkbox1[i].checked){
                localStorage.removeItem(table1.rows[i+1].cells[1].firstChild.data);
              }
            }
          
              
            viewStorage();
             //localStorageからのデータの取得（しゅとく）とテーブルへ表示（ひょうじ）
            let w_msg = "LocalStorageから" + w_cnt + "件を削除（delete）しました。";
            Swal.fire({
              imageUrl: 'img/error.jpg',
              imageWidth: 100,
              imageHeight: 100,
                title: "Memo app" //タイトルをここに設定
              , html : w_msg 
            //メッセージ内容をここに設定
              , type : "success" //ダイアログにアイコンを表示したい場合に設定する引数 warning,error,success,info,question
              , allowOutsideClick : false   //枠外クリックは許可しない
            });

        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";
      }
    });
  }
  },
    false
  );
}
  // version-up5 add-str
  const table1 =  document.getElementById("table1");
  table1.addEventListener(
    "click",
    (e) => {
      if(e.target.classList.contains("trash") === true){
        const tr = e.target.parentNode.parentNode;
        const w_key = tr.cells[1].textContent;
        const w_value= tr.cells[2].textContent;
        const w_msg = "LocalStorageから選択されている" +w_key + " " + w_value+  "を削除(delete)しますか？";  
  Swal.fire({
    imageUrl: 'img/question.jpg',
              imageWidth: 100,
              imageHeight: 100,
          title: "Memo app" //タイトルをここに設定
              , html : w_msg//メッセージ内容をここに設定
              , type : "question",
             
              showCancelButton: true,
              //ダイアログにアイコンを表示したい場合に設定する引数 warning,error,success,info,question
            //枠外クリックは許可しない
        }).then(function(result){
          if(result.value){

          
        localStorage.removeItem(w_key);
        viewStorage();
        let w_msg = "LocalStorageから" + w_key+ "" +  w_value + "を削除(delete)しました。";
        Swal.fire({
          imageUrl: 'img/error.jpg',
              imageWidth: 100,
              imageHeight: 100,
          title: "Memo app" //タイトルをここに設定
              , html : w_msg //メッセージ内容をここに設定
              , type :"success",
              allowOutsideClick: false,

        });
        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";
      }
    });

  }},
false
);
  //  version-up5 add-end

//localstorage ～削除
function allClearLocalStorage (){
  const allClear = document.getElementById("allClear");
  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      let w_msg= "LocalStorageのデータをすべて削除(all clear) します。 \nよろしいですか？";
      Swal.fire({
        imageUrl: 'img/question.jpg',
              imageWidth: 100,
              imageHeight: 100,
        title: "Memo app"
       , html: w_msg
      
       , type: "warning"
       ,  showCancelButton : true 
      }).then(function(result) {
        if (result.value) {
      
        localStorage.clear();
        viewStorage();
        let w_msg = "LocalStorageのデータをすべて削除(all clear) しました。"
       // window.alert(w_msg);
       Swal.fire({
        imageUrl: 'img/error.jpg',
              imageWidth: 100,
              imageHeight: 100,
        title: "Memo app" 
       
      , html : w_msg 
      , type : "success" 
      , allowOutsideClick : false   
    });

        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";

      }

});
    }, false
  );
};
//data 選択
function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}
function selectCheckBox(mode) {
  //let w_sel = "0";
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0){
      w_textKey =
        table1.rows[i + 1].cells[1].firstChild.data;
   w_textMemo =
        table1.rows[i + 1].cells[2].firstChild.data;
      //return (w_sel = "1");
    }
    w_cnt++;
  }
}
  document.getElementById("textKey").value = w_textKey;
    document.getElementById("textMemo").value = w_textMemo;
    // mode が　selectの場合
    if(mode === "select")
{
  if( w_cnt === 1){
    
    return w_cnt;
  }
  else{
    Swal.fire({
      imageUrl: 'img/o.jpg',
              imageWidth: 100,
              imageHeight: 100,
    title: "Memo app" //タイトルをここに設定
    , html : "１つ選択（select）してください。" 
   
    , type : "error" 
    , allowOutsideClick : false   
  });
  return 0;
}
}
if(mode === "del"){
  if( w_cnt >= 1){
    return w_cnt;
 }
 else{

  Swal.fire({
    imageUrl: 'img/o.jpg',
              imageWidth: 100,
              imageHeight: 100,
 title: "Memo app" 
    , html : "１つ以上選択（select）してください。" 
   
    ,type : "error"
    , allowOutsideClick : false 
  });
}
}
};

  


  


// localStorage
function viewStorage() {
  const list = document.getElementById("list");
  while (list.rows[0]) {
    list.deleteRow(0);
  }
  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);
    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");

    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);


    td1.innerHTML = "<input name ='chkbox1' type = 'checkbox' > ";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = '<img class="trash" src="img/trash_icon.png" >';
  }
  $("#table1").tablesorter({
    sortList: [[1,0]]
  });
  $("#table1").trigger("update");
}
