import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

// -----------------------------------------------------------------------------
// Persistência local
// -----------------------------------------------------------------------------

const SAVE_KEY = 'criatura-save';

function readSave() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
  } catch {
    return null;
  }
}

function writeSave(save) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

// -----------------------------------------------------------------------------
// Cenário principal em SVG
// -----------------------------------------------------------------------------

function ForestScene() {
  return (
    <svg
      className="forest-art"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#172526" />
          <stop offset=".55" stopColor="#536451" />
          <stop offset="1" stopColor="#d4a36d" />
        </linearGradient>
        <linearGradient id="ground" x2="0" y2="1">
          <stop stopColor="#667150" />
          <stop offset="1" stopColor="#171d17" />
        </linearGradient>
        <radialGradient id="haze">
          <stop stopColor="#f1bd7d" stopOpacity=".75" />
          <stop offset="1" stopColor="#f1bd7d" stopOpacity="0" />
        </radialGradient>
        <filter id="blur">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>

      {/* Céu, neblina e silhueta das montanhas */}
      <rect width="1440" height="900" fill="url(#sky)" />
      <ellipse cx="790" cy="480" rx="380" ry="180" fill="url(#haze)" filter="url(#blur)" />
      <path
        d="M0 470 210 245l145 167 206-265 227 300 178-215 239 253 122-143 113 139v220H0z"
        fill="#293934"
        opacity=".8"
      />
      <path
        d="M0 530 180 352l150 172 179-222 178 239 184-196 217 238 170-207 182 182v204H0z"
        fill="#354638"
        opacity=".86"
      />
      <path d="M0 510q210-55 395 22t403-12q274-91 642 25v355H0z" fill="url(#ground)" />

      {/* Árvores em primeiro e segundo plano */}
      <g fill="#18231e">
        <path d="M66 0h34v900H66zM-45 368 83 55l127 313h-57l111 206H-99l111-206z" />
        <path d="M278 0h29v900h-29zM191 404 292 94l105 310h-49l96 187H145l95-187z" />
        <path d="M1268 0h38v900h-38zM1171 397l117-341 121 341h-54l113 222h-362l115-222z" />
        <path d="M1430 0h31v900h-31zM1360 440l92-282 94 282h-42l88 175h-282l90-175z" />
        <path d="M462 0h21v268h-21zM407 150l66-199 69 199h-31l67 125H369l66-125z" />
        <path d="M1004 0h28v330h-28zM930 201l87-266 91 266h-40l88 161H879l89-161z" />
      </g>
      <g fill="#27342a" opacity=".9">
        <path d="M0 618 84 411l87 207h-38l76 128H-39l77-128zM260 650l75-179 76 179h-34l69 109H222l69-109zM1085 656l81-207 83 207h-38l73 124h-238l73-124z" />
      </g>

      {/* Grupo ao redor da fogueira */}
      <ellipse cx="735" cy="739" rx="130" ry="31" fill="#f8a45f" opacity=".5" filter="url(#blur)" />
      <g className="figures" fill="#111612">
        <path d="M660 665q8-36 31-38 24 2 29 38l12 82h-79zM665 633q1-35 26-37 28 2 27 37l-13 13-29-2z" />
        <path d="M704 695l36-35 11 11-26 44-19 9z" />
        <path d="M775 677q9-39 34-40 25 2 32 40l12 72h-91zM780 642q0-36 29-39 29 4 29 39l-14 12-31-2z" />
        <path d="M836 697l30-24 8 13-23 32-19 7z" />
      </g>
      <g fill="#d99a5a">
        <path d="M738 754q-16-24 0-47 2 15 11 20 11-16 5-31 32 27 12 58z" />
        <path d="M746 750q-7-12 2-24 1 9 7 11 5-11 1-17 18 16 6 30z" fill="#fff0b2" />
      </g>

      {/* Wendigo observando ao longe */}
      <g className="creature" fill="#101612" opacity=".95">
        <path d="M1110 467l-24-92 38 54 2-91 28 84 49-54-29 91q33 35 25 101l-10 70-31-16-19 18-16-23-26 9 8-75q-27-32 5-76z" />
        <path d="M1134 550l-30 120 18 6 39-103 21 102 19-5-4-136z" />
      </g>
      <g fill="#edc184" opacity=".8">
        <circle cx="1153" cy="494" r="3" />
        <circle cx="1171" cy="493" r="3" />
      </g>
      <rect width="1440" height="900" fill="url(#sky)" opacity=".08" />
    </svg>
  );
}

// -----------------------------------------------------------------------------
// Elementos da interface
// -----------------------------------------------------------------------------

function MenuButton({ icon, title, hint, onClick, disabled = false, selected = false }) {
  const classes = ['menu-button', selected && 'selected'].filter(Boolean).join(' ');

  return (
    <button className={classes} onClick={onClick} disabled={disabled}>
      <span className="button-glyph" aria-hidden="true">{icon}</span>
      <span>{title}</span>
      <span className="button-hint">{hint}</span>
    </button>
  );
}

function GameMenu({ hasSave, onNewGame, onContinue, onOptions }) {
  return (
    <nav className="main-menu" aria-label="Menu principal">
      <MenuButton
        icon="▶"
        title="Novo jogo"
        hint="COMEÇAR A INVESTIGAÇÃO"
        onClick={onNewGame}
        selected
      />
      <MenuButton
        icon="◷"
        title="Continuar"
        hint={hasSave ? 'RETOMAR ÚLTIMO REGISTRO' : 'NENHUM REGISTRO ENCONTRADO'}
        onClick={onContinue}
        disabled={!hasSave}
      />
      <MenuButton
        icon="⚙"
        title="Opções"
        hint="ÁUDIO E ACESSIBILIDADE"
        onClick={onOptions}
      />
    </nav>
  );
}

function DialogFrame({ children, onClose, labelledBy }) {
  return (
    <div className="dialog-backdrop" role="presentation" onClick={onClose}>
      <section
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-button" aria-label="Fechar" onClick={onClose}>×</button>
        {children}
      </section>
    </div>
  );
}

function OptionsDialog({ sound, onSoundChange, textSpeed, onTextSpeedChange, onClose }) {
  return (
    <DialogFrame onClose={onClose} labelledBy="dialog-title">
      <div className="dialog-kicker">AJUSTES DO JOGO</div>
      <h2 id="dialog-title">Opções</h2>

      <div className="setting-row">
        <div>
          <strong>Áudio</strong>
          <small>Música e efeitos sonoros</small>
        </div>
        <button className="toggle" aria-pressed={sound} onClick={onSoundChange}>
          {sound ? 'LIGADO' : 'DESLIGADO'}<i />
        </button>
      </div>

      <div className="setting-row">
        <div>
          <strong>Velocidade do texto</strong>
          <small>Ritmo das conversas e registros</small>
        </div>
        <select value={textSpeed} onChange={onTextSpeedChange}>
          <option>Devagar</option>
          <option>Normal</option>
          <option>Rápido</option>
        </select>
      </div>

      <button className="dialog-action" onClick={onClose}>Voltar</button>
    </DialogFrame>
  );
}

function IntroDialog({ onClose }) {
  return (
    <DialogFrame onClose={onClose} labelledBy="dialog-title">
      <div className="dialog-kicker">CAPÍTULO 01 · O ACAMPAMENTO</div>
      <h2 id="dialog-title">A serra chama.</h2>
      <p>
        Quatro adolescentes sobem a serra com o pai de um deles. A mata parece
        quieta demais. Há um ano, alguém desapareceu por ali — e ninguém conta
        a mesma história duas vezes.
      </p>
      <p className="dialog-note">
        Investigue as pistas. Fique perto do grupo. Quando a criatura encontrar
        vocês, prepare-se para lutar.
      </p>
      <button className="dialog-action" onClick={onClose}>Entendi <span>→</span></button>
    </DialogFrame>
  );
}

// -----------------------------------------------------------------------------
// Aplicação e estado do menu
// -----------------------------------------------------------------------------

function App() {
  const [view, setView] = useState('menu');
  const [hasSave, setHasSave] = useState(() => Boolean(readSave()));
  const [sound, setSound] = useState(true);
  const [textSpeed, setTextSpeed] = useState('Normal');

  function startGame(isNewGame = false) {
    const save = isNewGame ? { chapter: 1, updatedAt: Date.now() } : readSave() || { chapter: 1 };
    writeSave(save);
    setHasSave(true);
    setView('intro');
  }

  return (
    <main className="game-shell">
      <ForestScene />
      <div className="grain" aria-hidden="true" />

      <section className="start-panel" aria-label="Tela inicial de Criatura">
        <div className="title-block">
          <div className="eyebrow">SERRA DO CEDRO <span aria-hidden="true">·</span> 01:47</div>
          <h1>CRIATURA</h1>
          <p className="subtitle">A serra não esquece.</p>
        </div>

        <GameMenu
          hasSave={hasSave}
          onNewGame={() => startGame(true)}
          onContinue={() => startGame()}
          onOptions={() => setView('options')}
        />
      </section>

      {view === 'options' && (
        <OptionsDialog
          sound={sound}
          onSoundChange={() => setSound((current) => !current)}
          textSpeed={textSpeed}
          onTextSpeedChange={(event) => setTextSpeed(event.target.value)}
          onClose={() => setView('menu')}
        />
      )}
      {view === 'intro' && <IntroDialog onClose={() => setView('menu')} />}
    </main>
  );
}

// -----------------------------------------------------------------------------
// Inicialização
// -----------------------------------------------------------------------------

createRoot(document.getElementById('root')).render(<App />);
