const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"null", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let yoyos = [
  { id:1, style:"1A", name:"アクト3", color:"シルバー", Bearing:"ミネベアカーブベアリング", string:"Jストリング(イエロー)", long:"床からみぞおちまで", pads:"SGHG硬度70", Equipment:"-", data:"" },
  { id:2, style:"1A", name:"プラグマ", color:"ブラック×レインボースプラッシュ", Bearing:"C3カーブベアリング", string:"Kストリング ノーマル(ホワイト)", long:"床からみぞおちまで", pads:"SGHG硬度70", Equipment:"-", data:"" },
  { id:3, style:"1A", name:"レインフライEX", color:"マットブラック×パープルリム", Bearing:"初期搭載カーブベアリング", string:"Jストリング(イエロー)", long:"床からみぞおちまで", pads:"SGHG硬度60", Equipment:"-", data:"" },
  { id:4, style:"2A", name:"ループ720", color:"オレンジ/グリーン", Bearing:"初期搭載", string:"22P2N(ホワイト)", long:"81cm", pads:"", Equipment:"赤×青スペーサー", data:"" },
  { id:5, style:"2A", name:"ループ720", color:"オレンジ/グリーン", Bearing:"初期搭載", string:"22P2N(ホワイト)", long:"81cm", pads:"", Equipment:"赤×青スペーサー", data:"" },
  { id:6, style:"3A", name:"エンタングル2", color:"raw", Bearing:"ノンブランド曲面加工ベアリング", string:"3Aストリング(ホワイト)", long:"84cm", pads:"SGHG硬度40", Equipment:"3D Printed Rings 0.8g (Struggle / Entangle2)", data:"" },
  { id:7, style:"3A", name:"エンタングル2", color:"raw", Bearing:"ノンブランド曲面加工ベアリング", string:"3Aストリング(ホワイト)", long:"84cm", pads:"SGHG硬度40", Equipment:"3D Printed Rings 0.8g (Struggle / Entangle2)", data:"" },
  { id:8, style:"4A", name:"コントレイル", color:"イエロー/ゴールドハブ", Bearing:"C3フラットベアリング", string:"22P2N(ホワイト)", long:"105cm", pads:"REWIND JAPANパッド ノーマル", Equipment:"Thin×Middle", data:"" },
  { id:9, style:"4A", name:"コントレイル", color:"ミントグリーン/シルバーハブ", Bearing:"C3フラットベアリング", string:"22P2N(ホワイト)", long:"105cm", pads:"REWIND JAPANパッド ノーマル", Equipment:"Thin×Middle", data:"" },
  { id:10, style:"5A", name:"アクト3", color:"ブルー", Bearing:"C3カーブベアリング", string:"22P2N(ホワイト)", long:"93cm", pads:"SGHG硬度40", Equipment:"ponウエイト", data:"" },
  { id:11, style:"5A", name:"アクト3", color:"ブルー", Bearing:"C3カーブベアリング", string:"22P2N(ホワイト)", long:"93cm", pads:"SGHG硬度40", Equipment:"ponウエイト", data:"" },
  { id:12, style:"5A", name:"スピーダホリックXX", color:"グロウ", Bearing:"C3カーブベアリング", string:"22P2N(ホワイト)", long:"93cm", pads:"SGHG硬度40", Equipment:"ponウエイト", data:"" },
  { id:13, style:"5A", name:"code3", color:"ネイビー(sketch)", Bearing:"C3カーブベアリング", string:"Jストリング(イエロー)", long:"93cm", pads:"SGHG硬度40", Equipment:"MomijiPC", data:""},
]

let IncomeAndExpenses = [
  { id:1, move:"-1700", date:"2026/11/18", deteil:"ヨーヨーストリング", url:"https://yoyostorerewind.com/products/j-string-1a-style-50pcs" },
  { id:2, move:"+10000", date:"2026/12/02", deteil:"給料(12/10分)", url:"-" },
  { id:3, move:"-2000", date:"2026/12/02", deteil:"カラオケ", url:"-"},
]

let Progress = [
  { id:1, name:"A", progress:"15", date:"2026/11/18", Overview:"Aの概要(自己都合により省略)" },
  { id:2, name:"B", progress:"20", date:"2026/12/02", Overview:"Bの概要(自己都合により省略)" },
  { id:3, name:"C", progress:"9", date:"2026/11/01", Overview:"Cの概要(自己都合により省略)" },
] 

let ID1 =[
  { id:1, name:"根幹ページ", progress:"Finish", date:"2026/11/18" },
  { id:2, name:"遷移先ページ1", progress:"Get started", date:"2026/12/23" },
  { id:3, name:"遷移先ページ2", progress:"Not yet started", date:"" },
  { id:4, name:"遷移先ページ3", progress:"Not yet started", date:"" },
  { id:5, name:"遷移先ページ4", progress:"Not yet started", date:"" },
  { id:6, name:"遷移先ページ5", progress:"Not yet started", date:"" },
  { id:7, name:"遷移先ページ6", progress:"Not yet started", date:"" },
  { id:8, name:"遷移先ページ7", progress:"Not yet started", date:"" },
  { id:9, name:"遷移先ページ8", progress:"Not yet started", date:"" },
  { id:10, name:"遷移先ページ9", progress:"Not yet started", date:"" },
  { id:11, name:"遷移先ページ10", progress:"Not yet started", date:"" },
  { id:12, name:"遷移先ページ11", progress:"Not yet started", date:"" },
  { id:13, name:"遷移先ページ12", progress:"Not yet started", date:"" },
  { id:14, name:"埋め込み動画1", progress:"Finish", date:"2026/12/02" },
  { id:15, name:"埋め込み動画2", progress:"Not yet started", date:"" },
  { id:16, name:"埋め込み動画3", progress:"Not yet started", date:"" },
  { id:17, name:"埋め込み動画4", progress:"Not yet started", date:"" },
  { id:18, name:"埋め込み動画5", progress:"Not yet started", date:"" },
  { id:19, name:"埋め込み動画6", progress:"Not yet started", date:"" },
  { id:20, name:"埋め込み動画7", progress:"Not yet started", date:"" },
]

let ID2 =[
  { id:1, name:"A", progress:"Finish", date:"2026/11/18" },
  { id:2, name:"B", progress:"Finish", date:"2026/12/02" },
  { id:3, name:"C", progress:"Finish", date:"2026/11/01" },
  { id:4, name:"D", progress:"Get started", date:"2026/12/23" },
  { id:5, name:"E", progress:"Not yet started", date:"" },
  { id:6, name:"F", progress:"Not yet started", date:"" },
  { id:7, name:"G", progress:"Not yet started", date:"" },
  { id:8, name:"H", progress:"Not yet started", date:"" },
  { id:9, name:"I", progress:"Not yet started", date:"" },
  { id:10, name:"J", progress:"Not yet started", date:"" },
  { id:11, name:"K", progress:"Not yet started", date:"" },
  { id:12, name:"L", progress:"Not yet started", date:"" },
  { id:13, name:"M", progress:"Not yet started", date:"" },
  { id:14, name:"N", progress:"Finish", date:"2026/12/02" },
  { id:15, name:"O", progress:"Not yet started", date:"" },
  { id:16, name:"P", progress:"Not yet started", date:"" },
  { id:17, name:"Q", progress:"Not yet started", date:"" },
  { id:18, name:"R", progress:"Not yet started", date:"" },
  { id:19, name:"S", progress:"Not yet started", date:"" },
  { id:20, name:"T", progress:"Not yet started", date:"" },
]

let ID3 =[
  { id:1, name:"A", progress:"Finish", date:"2026/11/18" },
  { id:2, name:"B", progress:"Finish", date:"2026/12/02" },
  { id:3, name:"C", progress:"Finish", date:"2026/11/01" },
  { id:4, name:"D", progress:"Get started", date:"2026/12/23" },
  { id:5, name:"E", progress:"Not yet started", date:"" },
  { id:6, name:"F", progress:"Not yet started", date:"" },
  { id:7, name:"G", progress:"Not yet started", date:"" },
  { id:8, name:"H", progress:"Not yet started", date:"" },
  { id:9, name:"I", progress:"Not yet started", date:"" },
  { id:10, name:"J", progress:"Not yet started", date:"" },
  { id:11, name:"K", progress:"Not yet started", date:"" },
  { id:12, name:"L", progress:"Not yet started", date:"" },
  { id:13, name:"M", progress:"Not yet started", date:"" },
  { id:14, name:"N", progress:"Finish", date:"2026/12/02" },
  { id:15, name:"O", progress:"Not yet started", date:"" },
  { id:16, name:"P", progress:"Not yet started", date:"" },
  { id:17, name:"Q", progress:"Not yet started", date:"" },
  { id:18, name:"R", progress:"Not yet started", date:"" },
  { id:19, name:"S", progress:"Not yet started", date:"" },
  { id:20, name:"T", progress:"Not yet started", date:"" },
]

// 現在の日付を「YYYY-MM-DD」形式で取得する関数
  function getToday() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0"); // 0埋め
    const day = String(now.getDate()).padStart(2, "0");        // 0埋め
    return `${year}/${month}/${day}`;
  }

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', { data: station2 });
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});


app.get("/keiyo2/:number",(req,res)=>{
  const number = req.params.number;
  const dettail = station2[number];
  res.render('keiyo2_detail', { data: dettail });
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});


app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect("/keiyo");
});

app.get("/yoyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('yoyo', { data: yoyos });
});

app.get("/yoyo/create",(req, res) => {
  res.redirect('/public/yoyo_add.html');
});

app.get("/yoyo/:number",(req,res) => {
  const number = req.params.number;
  const detail = yoyos[number];
  res.render('yoyo_detail', { id: number, data: detail });
});

app.get("/yoyo/delete/:number", (req, res) => {
  yoyos.splice( req.params.number,1);
  res.redirect('/yoyo');
});

app.post("/yoyo", (req, res) => {
  const id = yoyos.length + 1;
  const style = req.body.style;
  const name = req.body.name;
  const coler = req.body.color;
  const Bearing = req.body.Bearing;
  const string = req.body.string;
  const long = req.body.long;
  const pads = req.body.pads;
  const Equipment = req.body.Equipment
  const data = req.body.data;
  yoyos.push({id: id, style: style, name: name, color:coler, Bearing: Bearing, string: string, long: long, pads: pads, Equipment:Equipment, data:data});
  console.log( yoyos );
  res.render('yoyo', {data: yoyos});
});

app.get("/yoyo/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = yoyos [ number ];
  res.render('yoyo_edit', {id: number, data: detail});
});

app.post("/yoyo/update/:number", (req, res) => {
  yoyos[req.params.number].style = req.body.style;
  yoyos[req.params.number].name = req.body.name;
  yoyos[req.params.number].color = req.body.color;
  yoyos[req.params.number].Bearing = req.body.Bearing;
  yoyos[req.params.number].string = req.body.string;
  yoyos[req.params.number].long = req.body.long;
  yoyos[req.params.number].pads = req.body.pads;
  yoyos[req.params.number].Equipment = req.body.Equipment;
  yoyos[req.params.number].data = req.body.data;
  console.log ( yoyos );
  res.redirect( '/yoyo' );
});

app.post("/yoyo/maintenance/:number", (req,res) => {
  const number = req.params.number;
  yoyos[number].data = getToday();
  console.log(yoyos[number]);
  res.redirect( '/yoyo' );
});

app.get("/IAE", (req, res) => {
  res.render('IAE', { data: IncomeAndExpenses });
});

app.get("/IAE/add", (req, res) => {
  res.redirect('/public/IAE_add.html');
});

app.get("/IAE/:number",(req,res)=>{
  const number = req.params.number;
  const dettail = IncomeAndExpenses[number];
  res.render('IAE_detail', { data: dettail });
});

app.get("/IAE/delete/:number", (req, res) => {
  IncomeAndExpenses.splice( req.params.number, 1 );
  res.redirect('/IAE' );
});

app.post("/IAE", (req, res) => {
  const id = IncomeAndExpenses.length + 1;
  const move = req.body.move;
  const date = getToday();
  const deteil = req.body.deteil;
  const url = req.body.url;
  IncomeAndExpenses.push( { id: id, move: move, date: date, deteil: deteil, url: url } );
  console.log( IncomeAndExpenses );
  res.render('IAE', {data: IncomeAndExpenses} );
});

app.get("/progress", (req, res) => {
  res.render('progress', { data: Progress });
});

app.get("/A", (req, res) => {
  res.render('A', { data: ID1 });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
