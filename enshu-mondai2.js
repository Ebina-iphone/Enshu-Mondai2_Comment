fetch('https://jsonplaceholder.typicode.com/users')  // Promiseを返す
    .then(response => {                                 //responseが！（成功の否定で失敗）の時、エラーを投げる。（responseにはHTTPステータスコード(200~299,404とか）が入る。
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
        //response(オブジェクト)をJsonとして読み込むためのjson()メソッド。
        //returnで.thenに結果（成功）がかえされる。理由は .then() ブロックは、非同期処理の完了後に得られた結果を次の工程へ引き渡す役割を担っている。
        //結果が成功で次へ進む。
    })

    .then(users => {
       const userList = users.map(user => `<li>${user.username}</li>`).join(''); //userListはオブジェクト。
       // user は .map() の中で使う一時的な変数（1人分のユーザーオブジェクト）

        //$でリスト要素にuserオブジェクトのnameプロパティを埋め込む。usersオブジェクトをmap()メソッドで中身の操作する。
        //.map() は、配列の中身を1つずつ取り出して、好きな形に変えて、新しい配列を作るメソッド。


        const ulList = '<ul>\n${userList}\n</ul>'; //\nhは見やすくするための改行　$は埋め込み。ul要素に{userList} を埋め込む。
        //javaScriptの中でHTMLを書くときには、HTMLを"文字列"として扱う必要があるのでバッククオートを使います。
        console.log(ulList);

        //userはオブジェクト。変数は中身オブジェクトconst userゆったら、プロパティ（nameとかidとか）たくさん入っている。
        //         const user = {
        //   id: 1,
        //   name: "さやか",
        //   email: "saya@example.com"
    })

    .catch(error => {
    console.error('エラーが発生しました:', error);
  });




    





//fetch() は Promise を返す。（成功したら次○○をすると進む）
//.thenは『引数として関数を受け取るメソッド』。そしてその関数にPromiseが成功したときの結果が自動的に渡される。
//fetchの目的→Javascriptができない、外部のデータを取りに行って、それを使うということをするために使われる。
//fetchの役割。サーバーに「このデータください」とリクエストを送る。レスポンスに帰ってきたデータが入っている。
//.then()は、結果が帰ってきたら、そのあとの処理の流れを指定する
//アロー関数
