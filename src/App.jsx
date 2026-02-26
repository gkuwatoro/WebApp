import React, { useState, useEffect } from 'react';
import { 
  Save, Cloud, Server, Laptop, Utensils, User, 
  FileCode2, Palette, Zap, Mail, Link, ArrowRight, ArrowLeft,
  CheckCircle2, XCircle, Lightbulb, PartyPopper, CloudUpload, HandPlatter,
  Database, FileX
} from 'lucide-react';

// --- クイズデータ（問題バンク） ---
const QUIZ_BANK = [
  {
    question: "Googleドキュメントのデータは、普段どこに保存されている？",
    options: ["手元のPCやスマホの中", "クラウド上のサーバー", "USBメモリの中"],
    answer: "クラウド上のサーバー",
    hint: "インターネットの向こう側にある、巨大なデータの貸し倉庫のことだよ！"
  },
  {
    question: "ブラウザとサーバーがやり取りする際の「会話のルール」を何と呼ぶ？",
    options: ["HTML", "HTTP", "USB"],
    answer: "HTTP",
    hint: "レストランでウェイターさんが厨房に注文を伝えるときの「言葉のルール」みたいなものだよ。"
  },
  {
    question: "Webページの「骨組み（文章や画像の配置）」を作る役割を持つ言葉はどれ？",
    options: ["CSS", "HTML", "JavaScript"],
    answer: "HTML",
    hint: "家造りでいうと「柱」や「壁」を作る担当だよ！"
  },
  {
    question: "Webページの「デザイン（色や見た目）」を整える言葉はどれ？",
    options: ["HTML", "CSS", "JavaScript"],
    answer: "CSS",
    hint: "家造りでいうと「ペンキ」や「壁紙」を塗る担当だよ！"
  },
  {
    question: "Googleドキュメントの「共有」は、裏側で何をしている？",
    options: ["ファイルのコピーをメールで送信する", "見るための招待状(URL)を渡す", "CD-ROMに焼いて送る"],
    answer: "見るための招待状(URL)を渡す",
    hint: "データはクラウドに1つだけ。みんなで同じ場所を見に行っているんだ。"
  },
  {
    question: "Googleドキュメントに「専用のファイル形式（.docxなど）」がない理由は？",
    options: ["まだ開発途中だから", "Web標準技術で画面を作っているから", "容量を節約するためだから"],
    answer: "Web標準技術で画面を作っているから",
    hint: "特別なソフトがなくても、ブラウザがHTML/CSS/JSを読み込んで画面を組み立てられる仕組みだからだよ。"
  },
  {
    question: "Webページに「動き（クリックしたらメニューが開くなど）」をつける言葉はどれ？",
    options: ["HTML", "CSS", "JavaScript"],
    answer: "JavaScript",
    hint: "家造りでいうと、自動ドアや照明のスイッチなど「動く仕掛け」を作る担当だよ！"
  }
];

// --- カスタムCSS（アニメーション用） ---
const GlobalStyles = () => (
  <style>{`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(15px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in { animation: fadeIn 0.6s ease-out forwards; }
    
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }
    .animate-float { animation: float 3s ease-in-out infinite; }

    @keyframes slideRight {
      0% { transform: translateX(-20px); opacity: 0; }
      100% { transform: translateX(0); opacity: 1; }
    }
    .animate-slide-right { animation: slideRight 0.5s forwards; }

    @keyframes confetti-fall {
      0% { transform: translateY(-10vh) rotate(0deg) translateX(0); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg) translateX(50px); opacity: 0; }
    }
    .confetti-piece {
      position: absolute;
      top: -20px;
      animation: confetti-fall linear forwards;
    }
    
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    .animate-shake { animation: shake 0.3s ease-in-out; }

    @keyframes packetSend {
      0% { left: 15%; opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { left: 50%; transform: translateX(-50%); opacity: 0; }
    }
    .animate-packet-send { animation: packetSend 0.8s linear forwards; }

    @keyframes packetReceive {
      0% { left: 50%; transform: translateX(-50%); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { left: 85%; transform: translateX(-100%); opacity: 0; }
    }
    .animate-packet-receive { animation: packetReceive 0.8s linear forwards; }
    
    @keyframes dbUpdate {
      0% { transform: scale(1); }
      50% { transform: scale(1.15); filter: brightness(1.2); }
      100% { transform: scale(1); }
    }
    .animate-db-update { animation: dbUpdate 0.5s ease-out forwards; }
  `}</style>
);

// --- 紙吹雪コンポーネント ---
const Confetti = () => {
  const colors = ['#fce18a', '#ff726d', '#b48def', '#f4306d', '#42e2b8', '#3b82f6'];
  const pieces = Array.from({ length: 80 }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 0.5}s`,
      animationDuration: `${Math.random() * 2 + 2}s`,
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      width: `${Math.random() * 10 + 6}px`,
      height: `${Math.random() * 20 + 10}px`,
    };
    return <div key={i} className="confetti-piece rounded-sm z-50" style={style} />;
  });
  return <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">{pieces}</div>;
};

// ==========================================
// ステップごとのコンポーネント
// ==========================================

const Step1Intro = () => {
  const [text, setText] = useState('');
  useEffect(() => {
    const interval = setInterval(() => {
      setText(prev => prev.length > 8 ? '' : prev + 'あ');
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center">
        なぜGoogleドキュメントには<br className="md:hidden" /><span className="text-blue-600">「保存」ボタン</span>がないの？
      </h2>
      <p className="text-slate-600 text-center max-w-2xl mx-auto">
        レポートを書いていて、保存し忘れてデータが消えた...😱 そんな経験ないかな？<br/>
        でも、Googleドキュメントにはそもそも「保存」ボタンがないし、「.docx」みたいな専用のファイル形式もない。これってどういうことだろう？
      </p>

      <div className="flex flex-col md:flex-row gap-6 justify-center mt-8">
        {/* デスクトップアプリの例 */}
        <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-slate-400 w-full max-w-sm flex flex-col items-center">
          <div className="flex w-full justify-between items-center mb-4">
            <h3 className="font-bold text-slate-700">従来のアプリ（Word等）</h3>
            <div className="bg-slate-100 p-2 rounded-full animate-pulse">
              <Save className="text-slate-500" size={20} />
            </div>
          </div>
          <div className="w-full bg-slate-50 h-24 rounded-lg p-3 text-slate-400 border border-slate-200 flex items-center justify-center text-sm">
            自分で「保存」を押さないと<br/>消えちゃう...
          </div>
        </div>

        {/* Webアプリの例 */}
        <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-blue-500 w-full max-w-sm flex flex-col items-center">
          <div className="flex w-full justify-between items-center mb-4">
            <h3 className="font-bold text-blue-700">Webアプリ（Google Docs等）</h3>
            <div className="flex items-center text-sm text-blue-500 gap-1 animate-pulse bg-blue-50 px-2 py-1 rounded-full">
              <CloudUpload size={16} /> 自動保存中
            </div>
          </div>
          <div className="w-full bg-blue-50 h-24 rounded-lg p-3 text-slate-700 border border-blue-100 font-mono text-lg flex items-start">
            {text}<span className="animate-ping text-blue-400">|</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Step2DataLocation = () => (
  <div className="animate-fade-in space-y-8">
    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center">
      データはキミのスマホには<span className="text-red-500">無い！？</span>
    </h2>
    <p className="text-slate-600 text-center max-w-2xl mx-auto">
      従来のアプリは、データをキミのパソコンやスマホの「中」に保存します。<br/>
      一方、Webアプリはインターネットの向こう側にある<strong>「クラウド（巨大なデータの貸し倉庫）」</strong>にデータを置いているんだ。
    </p>

    <div className="relative flex flex-col md:flex-row items-center justify-center gap-12 mt-12">
      <div className="flex flex-col items-center z-10">
        <div className="bg-white p-4 rounded-full shadow-lg border-2 border-slate-200">
          <Laptop size={48} className="text-slate-600" />
        </div>
        <span className="mt-2 font-bold text-slate-600">手元のPC・スマホ</span>
        <span className="text-xs text-slate-400">画面を見ているだけ</span>
      </div>

      {/* 通信アニメーション */}
      <div className="flex flex-col items-center relative w-32 h-16 md:w-48 justify-center">
        <div className="absolute w-full h-1 bg-blue-200 border-dashed border-t-2 border-blue-300"></div>
        <div className="absolute w-4 h-4 bg-blue-500 rounded-full animate-slide-right" style={{ animationIterationCount: 'infinite', animationDuration: '1.5s' }}></div>
        <span className="bg-white px-2 py-1 rounded text-xs text-blue-600 border border-blue-200 z-10 -mt-8 font-bold">インターネット</span>
      </div>

      <div className="flex flex-col items-center z-10">
        <div className="bg-blue-50 p-4 rounded-full shadow-lg border-2 border-blue-300 animate-float">
          <Cloud size={64} className="text-blue-500" />
        </div>
        <span className="mt-2 font-bold text-blue-700">クラウド（サーバー）</span>
        <span className="text-xs text-blue-500">本当のデータはここ！</span>
      </div>
    </div>
  </div>
);

const Step3BrowserApp = () => (
  <div className="animate-fade-in space-y-6">
    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center">
      ブラウザとサーバーの「レストラン通信」
    </h2>
    <p className="text-slate-600 text-center max-w-2xl mx-auto">
      クラウドにあるデータを見るために、キミの使っている<strong>ブラウザ</strong>（ChromeやSafariなど）は、裏でこんなやり取りをしています。レストランに例えてみよう！
    </p>

    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 mt-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center text-center flex-1">
          <div className="bg-orange-100 p-4 rounded-full mb-3"><User size={40} className="text-orange-500" /></div>
          <h4 className="font-bold text-orange-600 text-lg">お客さん<br/><span className="text-sm text-orange-400">（ブラウザ）</span></h4>
          <p className="text-sm text-slate-500 mt-2 bg-slate-50 p-2 rounded">「Google Docsの画面を見せて！」と注文する</p>
        </div>

        <div className="flex flex-col items-center flex-1 relative">
          <div className="text-blue-500 font-bold mb-2">HTTP（エイチティーティーピー）</div>
          <div className="flex items-center gap-2">
            <ArrowRight className="text-blue-300 animate-pulse" />
            <HandPlatter size={32} className="text-blue-500 animate-slide-right" style={{ animationIterationCount: 'infinite' }} />
            <ArrowRight className="text-blue-300 animate-pulse" />
          </div>
          <p className="text-sm text-slate-500 mt-4 text-center">注文を伝えるウェイターさんの<br/><strong>「言葉のルール」</strong></p>
        </div>

        <div className="flex flex-col items-center text-center flex-1">
          <div className="bg-green-100 p-4 rounded-full mb-3"><Server size={40} className="text-green-600" /></div>
          <h4 className="font-bold text-green-700 text-lg">厨房<br/><span className="text-sm text-green-500">（サーバー）</span></h4>
          <p className="text-sm text-slate-500 mt-2 bg-slate-50 p-2 rounded">注文を受けて、画面のデータを作って返す</p>
        </div>
      </div>
    </div>
  </div>
);

const Step4WebTechs = () => (
  <div className="animate-fade-in space-y-6">
    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center">
      サーバーから届くのは「組み立てキット」
    </h2>
    <p className="text-slate-600 text-center max-w-2xl mx-auto">
      実は、厨房（サーバー）から届くのは完成した１枚の絵ではなく、<strong>「画面の組み立てキット」</strong>なんだ。<br/>ブラウザは送られてきた３つの材料を使って、一瞬で画面を組み立てているよ！
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      <div className="bg-white border-t-4 border-orange-500 rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-orange-100 p-3 rounded-lg"><FileCode2 className="text-orange-500" /></div>
          <h3 className="font-bold text-xl text-slate-800">HTML</h3>
        </div>
        <p className="text-sm text-slate-600 font-bold mb-2">役割：家の「骨組み」</p>
        <p className="text-sm text-slate-500">柱や壁のように、どこにどんな文章や画像があるかを決める言葉。</p>
      </div>

      <div className="bg-white border-t-4 border-blue-500 rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform delay-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 p-3 rounded-lg"><Palette className="text-blue-500" /></div>
          <h3 className="font-bold text-xl text-slate-800">CSS</h3>
        </div>
        <p className="text-sm text-slate-600 font-bold mb-2">役割：家の「デザイン」</p>
        <p className="text-sm text-slate-500">ペンキや壁紙のように、文字の色や大きさをオシャレに整える言葉。</p>
      </div>

      <div className="bg-white border-t-4 border-yellow-400 rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform delay-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-yellow-100 p-3 rounded-lg"><Zap className="text-yellow-500" /></div>
          <h3 className="font-bold text-xl text-slate-800">JavaScript</h3>
        </div>
        <p className="text-sm text-slate-600 font-bold mb-2">役割：家の「動く仕掛け」</p>
        <p className="text-sm text-slate-500">自動ドアや照明のように、クリックしたら動く仕組みを作る言葉。</p>
      </div>
    </div>
  </div>
);

const Step4_5Database = () => (
  <div className="animate-fade-in space-y-6">
    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center">
      クラウドの中身は「ファイル」じゃない！？
    </h2>
    <p className="text-slate-600 text-center max-w-2xl mx-auto">
      「クラウドにデータがある」と聞くと、Wordファイルのような「完成した書類」がポンと置かれていると思うかもしれないね。<br/>
      でも実は、クラウドの中ではもっと賢い方法で保管されているんだ。
    </p>

    <div className="flex flex-col md:flex-row gap-8 justify-center mt-12">
      {/* 勘違いのイメージ */}
      <div className="bg-slate-100 p-6 rounded-2xl w-full max-w-sm flex flex-col items-center relative opacity-70">
        <div className="absolute -top-4 -right-4 bg-red-500 text-white px-3 py-1 font-bold rounded-full transform rotate-12 shadow-md">
          よくある勘違い！
        </div>
        <FileX size={64} className="text-slate-400 mb-4" />
        <h3 className="font-bold text-slate-700 mb-2">ファイルとして保存</h3>
        <p className="text-sm text-slate-500 text-center">完成した書類のデータが、そのまま1つの塊（ファイル）として置かれているわけではないんだ。</p>
      </div>

      {/* 実際の姿（データベース） */}
      <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-200 shadow-lg w-full max-w-sm flex flex-col items-center relative">
        <div className="absolute -top-4 -left-4 bg-blue-500 text-white px-3 py-1 font-bold rounded-full transform -rotate-12 shadow-md">
          実際の姿！
        </div>
        <Database size={64} className="text-blue-500 mb-4 animate-float" />
        <h3 className="font-bold text-blue-700 mb-2">データベースとして保管</h3>
        <p className="text-sm text-blue-800 text-center">
          文章、文字の色、画像のURLなど、<strong>「バラバラの部品」</strong>として整理整頓して保管されているよ。<br/>
          レゴブロックを色や形ごとに分けて箱にしまっているイメージだね！
        </p>
      </div>
    </div>
  </div>
);

const Step5Sharing = () => {
  const [animState, setAnimState] = useState('idle');
  const [syncText, setSyncText] = useState('');

  useEffect(() => {
    let isMounted = true;
    let seq = 0;
    const texts = ["こんにちは！", "なるほど💡", "追記します"];

    const runAnimation = async () => {
      while (isMounted) {
        setAnimState('idle');
        setSyncText('');
        await new Promise(r => setTimeout(r, 1000));
        if (!isMounted) break;

        setAnimState('typing');
        setSyncText(texts[seq % texts.length]);
        await new Promise(r => setTimeout(r, 800));
        if (!isMounted) break;

        setAnimState('sending');
        await new Promise(r => setTimeout(r, 800));
        if (!isMounted) break;

        setAnimState('updating');
        await new Promise(r => setTimeout(r, 600));
        if (!isMounted) break;

        setAnimState('receiving');
        await new Promise(r => setTimeout(r, 800));
        if (!isMounted) break;

        setAnimState('done');
        await new Promise(r => setTimeout(r, 2000));
        
        seq++;
      }
    };
    runAnimation();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center">
        なぜ「共有」すると、同時に編集できるの？
      </h2>
      <p className="text-slate-600 text-center max-w-2xl mx-auto">
        Webアプリでは、ファイルを丸ごと送り合うのではなく、クラウドのデータベースにある<strong>「部品」</strong>をみんなで見ています。<br/>
        誰かが変更すると、その「変更された部品だけ」が他の人にすぐ配られるから、リアルタイムで画面が同期されるんだ！
      </p>

      {/* 同時編集アニメーション */}
      <div className="relative mt-10 bg-white rounded-2xl shadow-lg border border-slate-200 p-6 md:p-8 overflow-hidden h-72 flex flex-col justify-center max-w-3xl mx-auto">
        
        {/* 背景の接続線 */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0"></div>
        <div className="absolute top-1/2 left-[15%] w-[70%] h-1 border-t-2 border-dashed border-slate-300 -translate-y-1/2 z-0"></div>

        <div className="relative z-10 flex justify-between items-center w-full">
          {/* Aさん */}
          <div className="flex flex-col items-center w-28">
            <div className="bg-blue-100 p-3 rounded-full mb-3 relative">
              <Laptop size={32} className="text-blue-600" />
              {animState === 'typing' && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500"></span>
                </span>
              )}
            </div>
            <h4 className="font-bold text-slate-700 text-xs md:text-sm mb-2 text-center">Aさん<br/>（編集者）</h4>
            <div className={`w-full h-10 bg-slate-50 border rounded flex items-center justify-center text-xs md:text-sm font-bold ${animState !== 'idle' ? 'text-slate-800 border-blue-300 bg-blue-50' : 'text-slate-400 border-slate-200'}`}>
              {animState !== 'idle' ? syncText : '...'}
            </div>
          </div>

          {/* データベース */}
          <div className="flex flex-col items-center w-28">
            <div className={`bg-slate-800 p-4 rounded-xl mb-3 ${animState === 'updating' ? 'animate-db-update bg-green-600 shadow-lg shadow-green-200' : 'transition-colors duration-300'}`}>
              <Database size={40} className="text-white" />
            </div>
            <h4 className="font-bold text-slate-700 text-xs md:text-sm mb-2 text-center">クラウドDB</h4>
            <div className={`w-full h-10 bg-slate-50 border rounded flex items-center justify-center text-xs md:text-sm font-bold ${['updating', 'receiving', 'done'].includes(animState) ? 'text-slate-800 border-green-300 bg-green-50' : 'text-slate-400 border-slate-200'}`}>
              {['updating', 'receiving', 'done'].includes(animState) ? syncText : '...'}
            </div>
          </div>

          {/* Bさん */}
          <div className="flex flex-col items-center w-28">
            <div className="bg-orange-100 p-3 rounded-full mb-3">
              <Laptop size={32} className="text-orange-600" />
            </div>
            <h4 className="font-bold text-slate-700 text-xs md:text-sm mb-2 text-center">Bさん<br/>（閲覧者）</h4>
            <div className={`w-full h-10 bg-slate-50 border rounded flex items-center justify-center text-xs md:text-sm font-bold ${animState === 'done' ? 'text-slate-800 border-orange-300 bg-orange-50' : 'text-slate-400 border-slate-200'}`}>
              {animState === 'done' ? syncText : '...'}
            </div>
          </div>
        </div>

        {/* 送信パケット */}
        {animState === 'sending' && (
          <div className="absolute top-1/2 -translate-y-1/2 px-3 py-1 bg-blue-500 text-white rounded-full text-xs font-bold animate-packet-send shadow-md z-20 whitespace-nowrap">
            更新: {syncText}
          </div>
        )}

        {/* 受信パケット */}
        {animState === 'receiving' && (
          <div className="absolute top-1/2 -translate-y-1/2 px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold animate-packet-receive shadow-md z-20 whitespace-nowrap">
            最新: {syncText}
          </div>
        )}
        
        {/* 説明テキスト */}
        <div className="absolute bottom-4 left-0 w-full text-center text-sm md:text-base font-bold text-slate-600">
          {animState === 'idle' && "待機中..."}
          {animState === 'typing' && "Aさんが文章を入力！"}
          {animState === 'sending' && "変更された「部品」だけをサーバーへ送信！"}
          {animState === 'updating' && "データベースの部品が上書きされる！"}
          {animState === 'receiving' && "サーバーからBさんへ最新の部品を通知！"}
          {animState === 'done' && "Bさんの画面にリアルタイムで反映された！"}
        </div>
      </div>
    </div>
  );
};

const Step6Conclusion = () => (
  <div className="animate-fade-in space-y-8 text-center">
    <div className="inline-block bg-yellow-100 p-4 rounded-full mb-4">
      <Lightbulb size={48} className="text-yellow-500" />
    </div>
    <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
      謎解き完了！
    </h2>
    
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto text-left space-y-6">
      <div className="border-l-4 border-blue-500 pl-4">
        <h3 className="font-bold text-lg text-slate-800">Q. なぜ「保存」ボタンがないの？</h3>
        <p className="text-slate-600 mt-2">
          A. キーボードを打つたびに、ブラウザが自動でクラウド上のデータベースにデータを送ってくれているから！
        </p>
      </div>
      
      <div className="border-l-4 border-green-500 pl-4">
        <h3 className="font-bold text-lg text-slate-800">Q. なぜ専用のファイル形式（.docxなど）を持たないの？</h3>
        <p className="text-slate-600 mt-2">
          A. 専用ソフトがなくても、世界共通の技術（HTML/CSS/JavaScript）を使えば、ブラウザが自動で画面を組み立ててくれるから！
        </p>
      </div>

      <div className="bg-slate-50 p-4 rounded-lg mt-6 text-sm text-slate-500">
        💡 ちなみに、先生に提出するために「Word形式」が必要な時はどうしてる？<br/>
        その時は「ダウンロード」を選ぶよね。あれは、クラウドにお願いして、Webのデータを一時的にWord形式に<strong>「翻訳（変換）」して手元のPCに持ってきている</strong>んだよ。
      </div>
    </div>
  </div>
);

// --- クイズコンポーネント ---
const QuizStep = ({ onComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong' | null

  useEffect(() => {
    // コンポーネントマウント時にランダムに3問選択
    const shuffled = [...QUIZ_BANK].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 3));
  }, []);

  if (questions.length === 0) return <div>準備中...</div>;

  const currentQ = questions[currentIndex];
  // 選択肢もシャッフルして表示
  const shuffledOptions = [...currentQ.options].sort(() => 0.5 - Math.random());

  const handleAnswer = (selected) => {
    if (feedback) return; // 連打防止

    if (selected === currentQ.answer) {
      setFeedback('correct');
      setShowHint(false);
      setTimeout(() => {
        setFeedback(null);
        if (currentIndex < 2) {
          setCurrentIndex(prev => prev + 1);
        } else {
          onComplete(); // 全問クリア
        }
      }, 1500);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 800);
      setShowHint(true);
    }
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">チャレンジ問題！</h2>
        <p className="text-slate-500 mt-2">全問正解でクリアだよ！（第 {currentIndex + 1} / 3 問）</p>
        
        {/* プログレスバー */}
        <div className="w-full bg-slate-200 h-2 rounded-full mt-4 overflow-hidden">
          <div 
            className="bg-blue-500 h-full transition-all duration-500"
            style={{ width: `${(currentIndex / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className={`bg-white rounded-2xl shadow-xl p-6 md:p-8 ${feedback === 'wrong' ? 'animate-shake border-red-200' : ''}`}>
        <h3 className="text-xl font-bold text-slate-800 mb-6">{currentQ.question}</h3>
        
        <div className="space-y-3">
          {shuffledOptions.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              disabled={feedback !== null}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                feedback === 'correct' && opt === currentQ.answer
                  ? 'bg-green-100 border-green-500 text-green-800'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* フィードバック表示 */}
        {feedback === 'correct' && (
          <div className="mt-6 p-4 bg-green-50 text-green-700 rounded-xl flex items-center justify-center gap-2 animate-fade-in font-bold">
            <CheckCircle2 size={24} /> 正解！その調子！
          </div>
        )}
        
        {/* ヒント表示 */}
        {showHint && feedback !== 'correct' && (
          <div className="mt-6 p-4 bg-yellow-50 text-yellow-800 rounded-xl border border-yellow-200 flex items-start gap-3 animate-fade-in">
            <Lightbulb className="text-yellow-500 shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-bold text-sm mb-1">ヒント</p>
              <p className="text-sm">{currentQ.hint}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// メインアプリケーション
// ==========================================

export default function App() {
  const [step, setStep] = useState(0);
  const [isCleared, setIsCleared] = useState(false);

  const steps = [
    { component: Step1Intro, title: "1. 導入" },
    { component: Step2DataLocation, title: "2. データの居場所" },
    { component: Step3BrowserApp, title: "3. ブラウザアプリとは" },
    { component: Step4WebTechs, title: "4. 画面の作り方" },
    { component: Step4_5Database, title: "5. データの形" },
    { component: Step5Sharing, title: "6. 共有の仕組み" },
    { component: Step6Conclusion, title: "7. 種明かし" },
    { component: QuizStep, title: "8. チャレンジ" }
  ];

  const CurrentStepComponent = steps[step].component;

  const handleNext = () => {
    if (step < steps.length - 1) setStep(prev => prev + 1);
  };

  const handlePrev = () => {
    if (step > 0) setStep(prev => prev - 1);
  };

  const handleQuizComplete = () => {
    setIsCleared(true);
  };

  const resetLearning = () => {
    setIsCleared(false);
    setStep(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-200 overflow-x-hidden">
      <GlobalStyles />
      {isCleared && <Confetti />}

      {/* ヘッダー＆プログレス */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-lg font-bold text-slate-700 flex items-center gap-2">
            <Cloud className="text-blue-500" />
            ブラウザアプリの仕組みを探ろう
          </h1>
          
          <div className="flex gap-1 mt-4">
            {steps.map((s, idx) => (
              <div 
                key={idx} 
                className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
                  idx <= step ? 'bg-blue-500' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
      </header>

      {/* メインコンテンツエリア */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12 min-h-[60vh] flex flex-col justify-center">
        {isCleared ? (
          <div className="text-center animate-fade-in space-y-6 bg-white p-10 rounded-3xl shadow-xl">
            <div className="inline-block bg-yellow-100 p-6 rounded-full">
              <PartyPopper size={64} className="text-yellow-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">クリアおめでとう！</h2>
            <p className="text-slate-600">
              Webアプリの裏側でどんなことが起きているか、バッチリ理解できたね！<br/>
              普段使っている色々なアプリも、実は同じ仕組みで動いているかもしれないよ。
            </p>
            <button 
              onClick={resetLearning}
              className="mt-8 px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              最初からもう一度見る
            </button>
          </div>
        ) : (
          <CurrentStepComponent onComplete={handleQuizComplete} />
        )}
      </main>

      {/* ナビゲーションフッター */}
      {!isCleared && step < steps.length - 1 && (
        <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 z-40">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <button
              onClick={handlePrev}
              disabled={step === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-colors ${
                step === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ArrowLeft size={20} /> 前へ
            </button>
            
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-colors shadow-md"
            >
              {step === steps.length - 2 ? 'クイズに挑戦！' : '次へ進む'} <ArrowRight size={20} />
            </button>
          </div>
        </footer>
      )}
      
      {/* 余白確保（固定フッター用） */}
      {!isCleared && <div className="h-24"></div>}
    </div>
  );
}