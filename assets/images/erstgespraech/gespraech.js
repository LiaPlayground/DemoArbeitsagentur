(() => {
  const query = decodeURIComponent(location.search.slice(1)).split("#")[0];
  const courseUrl = /^https?:\/\//i.test(query) ? query : window.LIA?.defaultCourseURL || document.baseURI;
  const assetRoot = new URL("assets/images/erstgespraech/", new URL(courseUrl, document.baseURI));
  const asset = (name) => new URL(name, assetRoot).href;
  const mouthRegions = {
    fk: { open: [380, 244], rest: [403, 234], size: [66, 46] },
    a: { open: [210, 206], rest: [220, 205], size: [54, 38] },
  };
  const configured = new WeakSet();
  let context;
  let recordings;

  async function prepareAudio() {
    context ??= new AudioContext();
    context.resume().catch(() => {});
    recordings ??= Promise.all([
      fetch(asset("gespraech.json")).then((response) => response.json()),
      fetch(asset("gespraech.mp3"))
        .then((response) => response.arrayBuffer())
        .then((bytes) => context.decodeAudioData(bytes)),
    ]);
    return recordings;
  }

  function configureSpeech(story) {
    if (story.id !== "erstgespraech" || configured.has(story)) return;
    configured.add(story);
    story.view.host.scrollIntoView({ block: "nearest" });
    const speech = story.view.speech;
    const browserSpeak = speech.speak.bind(speech);
    const browserCancel = speech.cancel.bind(speech);
    const browserPause = speech.pause.bind(speech);
    const browserResume = speech.resume.bind(speech);
    let active;
    let revision = 0;

    speech.cancel = () => {
      revision++;
      active?.stop();
      active = undefined;
      browserCancel();
    };
    speech.pause = () => active ? context.suspend().catch(() => {}) : browserPause();
    speech.resume = () => active ? context.resume().catch(() => {}) : browserResume();

    speech.speak = async (text, voice) => {
      speech.cancel();
      const request = revision;
      try {
        const [cues, buffer] = await prepareAudio();
        if (request !== revision) return;
        const cue = cues[text];
        if (!cue || context.state !== "running") return browserSpeak(text, voice);
        const source = context.createBufferSource();
        source.buffer = buffer;
        source.connect(context.destination);
        source.start(0, ...cue);
        active = source;
        await new Promise((resolve) => {
          source.onended = () => {
            source.disconnect();
            if (source === active) active = undefined;
            resolve();
          };
        });
      } catch {
        if (request === revision) return browserSpeak(text, voice);
      }
    };
  }

  function register({ PIXI, defineActor, on }) {
    defineActor("jobcenter-portrait", async (_scene, character) => {
      const [rest, open] = await Promise.all([
        PIXI.Assets.load(asset(character.src)),
        PIXI.Assets.load(asset(character.kv.talk)),
      ]);
      const region = mouthRegions[character.id];
      const [width, height] = region.size;
      const texture = new PIXI.Texture({
        source: open.source,
        frame: new PIXI.Rectangle(region.open[0] - width / 2, region.open[1] - height / 2, width, height),
      });
      const portrait = new PIXI.Sprite(rest);
      portrait.anchor.set(0.5, 1);
      const mouth = new PIXI.Sprite(texture);
      mouth.position.set(region.rest[0] - (rest.width + width) / 2, region.rest[1] - rest.height - height / 2);

      const canvas = Object.assign(document.createElement("canvas"), { width, height });
      const pen = canvas.getContext("2d");
      pen.translate(width / 2, height / 2);
      pen.scale(width / 2, height / 2);
      const edge = pen.createRadialGradient(0, 0, 0.62, 0, 0, 1);
      edge.addColorStop(0, "#fff");
      edge.addColorStop(1, "#fff0");
      pen.fillStyle = edge;
      pen.fillRect(-1, -1, 2, 2);
      const maskTexture = PIXI.Texture.from(canvas);
      const mask = new PIXI.Sprite(maskTexture);
      mask.position.copyFrom(mouth.position);
      mouth.mask = mask;
      mouth.visible = false;

      const view = new PIXI.Container();
      view.addChild(portrait, mouth, mask);
      return {
        view,
        height: rest.height,
        // Lippenbewegung abgeschaltet (2026-12-04): der Mund bleibt beim Sprechen geschlossen.
        talk() {},
        destroy() {
          view.destroy({ children: true });
          texture.destroy();
          maskTexture.destroy(true);
        },
      };
    });

    on("start", configureSpeech);
    on("resume", configureSpeech);
    document.addEventListener("click", (event) => {
      const story = event.target?.closest?.("lia-pixi-story");
      if (story?.script?.id === "erstgespraech" && event.target.closest(".lp-screen button")) {
        prepareAudio().catch(() => {});
      }
    }, true);
  }

  (window.LiaPixiPlugins ??= []).push(register);
})();
