(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, 589753, e => {
  "use strict";

  var t = e.i(792082);
  var s = e.i(7284);
  var i = e.i(138914);
  var a = e.i(536925);
  var n = e.i(610963);
  var l = e.i(193903);
  var r = e.i(517172);
  var o = e.i(347706);
  var d = e.i(95379);
  let _Component3 = ({
    className: e,
    customLabel: i,
    children: a
  }) => {
    let n = (0, r.f)();
    return <div className={(0, s.q)("w-3/5", e)}><span className="mb-2 block font-sans text-caption opacity-50">{i || n.formatMessage({
          id: "Fr03DQ",
          defaultMessage: [{
            type: 0,
            value: "Attachment:"
          }]
        })}</span>{a}</div>;
  };
  var h = e.i(11590);
  let _Component2 = () => {
    let e = (0, r.f)();
    return <h.F><div className="border-copy-primary/50 relative col-span-full border-b border-dashed"><div className="-top-6xs absolute inset-s-0 flex -translate-y-full items-center"><span className="me-2 block font-mono text-[0.875rem] opacity-50">{"<|endoftext|>"}</span><h.d asChild={true}><button type="button" className="text-0.6rem block aspect-square size-4 rounded-full bg-primary-12! font-mono leading-none font-semibold text-secondary-60">?</button></h.d><h.z><h.c className="py-6xs data-[state=open]:data-[side=top]:animate-slideDownAndFade data-[state=open]:data-[side=right]:animate-slideLeftAndFade data-[state=open]:data-[side=bottom]:animate-slideUpAndFade data-[state=open]:data-[side=left]:animate-slideRightAndFade max-w-50 rounded-s bg-secondary-100 px-1 text-center font-mono text-[0.875rem] shadow-sm will-change-[transform,opacity]" sideOffset={8} side="top">{e.formatMessage({
                id: "cXl1/2",
                defaultMessage: [{
                  type: 0,
                  value: "These are standalone conversations"
                }]
              })}<h.j className="fill-surface-primary" /></h.c></h.z></div></div></h.F>;
  };
  let _Component = ({
    type: e,
    indexNumber: i,
    customLabel: a,
    children: n,
    layout: l = "vertical"
  }) => {
    let o = (0, r.f)();
    return <div className="flex w-full max-w-full min-w-0 flex-col"><div className="relative min-w-full"><div className={(0, s.q)("absolute inset-s-0 top-0 h-full w-[3px]", {
          "bg-[#EF8A62] dark:bg-[#7a2600]": e === "input",
          "bg-[#67A9CF] dark:bg-[#0d364e]": e === "output"
        })} /><div className="bg-primary-4 px-5 py-3"><div className="mb-6xs flex items-center text-caption font-medium"><div className={(0, s.q)("md:pe-6xs me-1 flex items-center justify-center rounded-full px-1 py-0.5 text-[0.65rem] leading-none text-[white] md:absolute md:inset-s-px md:top-0 md:min-h-[1.2rem] md:-translate-inline-full md:rounded-e-none md:ps-2", {
              "bg-[#EF8A62] dark:bg-[#7a2600]": e === "input",
              "bg-[#67A9CF] dark:bg-[#0d364e]": e === "output"
            })}><span>{i}</span></div><span className={(0, s.q)("block", {
              "text-[#EF8A62] dark:text-[#ca3f00]": e === "input",
              "text-[#67A9CF] dark:text-[#2e88bd]": e === "output"
            })}>{a || (e === "input" ? o.formatMessage({
                id: "wjaRJZ",
                defaultMessage: [{
                  type: 0,
                  value: "Input"
                }]
              }) : o.formatMessage({
                id: "Lg1+Un",
                defaultMessage: [{
                  type: 0,
                  value: "Output"
                }]
              }))}</span></div><div className={(0, s.q)("flex gap-y-5 font-mono text-[0.875rem] [&>img]:mt-3 [&>p]:text-[0.875rem]", {
            "flex-col": l === "vertical",
            "gap-x-s md:flex-row": l === "horizontal"
          })}>{n}</div></div></div></div>;
  };
  var m = e.i(54956);
  var x = e.i(453214);
  let g = {
    "geary-the-robot": () => <t.Fragment><_Component type="input" indexNumber={1}>a friendly-looking robot wearing a baseball cap standing in an upright pose facing the camera. it has a smile on its face.</_Component><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-01.jpg" alt="Robot output" width="597" height="619" /></_Component><_Component2 /><_Component type="input" indexNumber={1}>Geary stands tall, facing the camera, wearing a blue and green baseball cap.<_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-01.jpg" alt="Robot output" width="597" height="619" /></_Component3></_Component><div className="hidden md:block" /><_Component type="input" indexNumber={2}><p>Geary likes to play frisbee:</p><p>Geary is jumping in the air with one arm up, about to catch a frisbee that is flying towards him.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-02.jpg" alt="Geary playing frisbee" width="597" height="619" /></_Component><_Component type="input" indexNumber={4}><p>Geary also likes to program computers:</p><p>Geary is sitting at a desk in front of a big computer monitor. The monitor is showing green code against a black background. Geary's hands are on the keyboard, and he is sitting in a comfortable gamers chair. We are looking from the side.</p></_Component><_Component type="output" indexNumber={5}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-03.jpg" alt="Geary writing code" width="597" height="619" /></_Component><_Component type="input" indexNumber={6}><p>Geary also likes to ride his bicycle:</p><p>Geary is riding a bicycle. We are looking at him from the side as he whizzes by.</p></_Component><_Component type="output" indexNumber={7}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-04.jpg" alt="Geary riding his bike" width="597" height="619" /></_Component><_Component type="input" indexNumber={8}><p>Geary also likes to cook food.</p><p>Geary is standing by a stove cooking eggs in a frying pan.</p></_Component><_Component type="output" indexNumber={9}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-05.jpg" alt="Geary cooking eggs" width="597" height="619" /></_Component><_Component type="input" indexNumber={10}><p>Geary also likes to play music:</p><p>Geary is playing the violin.</p></_Component><_Component type="output" indexNumber={11}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-06.jpg" alt="Geary playing the violin" width="597" height="619" /></_Component></t.Fragment>,
    "sally-the-mailwoman": () => <t.Fragment><_Component type="input" indexNumber={1}>A cartoon mail delivery person with a smile on her face. She is standing facing forward in front of a white background.</_Component><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/sally-01.jpg" alt="Sally output" width="595" height="617" /></_Component><_Component2 /><_Component type="input" indexNumber={1}>This is Sally, a mail delivery person: Sally is standing facing the camera with a smile on her face.<_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/sally-01.jpg" alt="Sally, a mail delivery person" width="595" height="617" /></_Component3></_Component><div className="hidden md:block" /><_Component type="input" indexNumber={2}>Here, Sally is about to deliver a letter. Sally is standing in front of a red door to a house, holding a letter in her hand. We are looking at her from the side.</_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/sally-02.jpg" alt="Sally is facing the camera" width="595" height="617" /></_Component><_Component type="input" indexNumber={4}>Now Sally is being chased by a dog. Sally is running down the sidewalk and as a golden retriever is chasing her.</_Component><_Component type="output" indexNumber={5}><d.default src="https://cdn.openai.com/hello-gpt-4o/sally-03.jpg" alt="Sally being chased by a dog" width="595" height="617" /></_Component><_Component type="input" indexNumber={6}>Uh oh, Sally has tripped!<br />Sally has tripped over a branch that was blocking the sidewalk, and she is trying to stand up. The dog is still chasing her in the background.</_Component><_Component type="output" indexNumber={7}><d.default src="https://cdn.openai.com/hello-gpt-4o/sally-04.jpg" alt="Sally has tripped over a branch" width="595" height="617" /></_Component><_Component type="input" indexNumber={8}><p>The dog reaches Sally, and it turns out it was a nice dog!</p><p>Sally is now petting the dog. It is holding the branch in its mouth.</p></_Component><_Component type="output" indexNumber={9}><d.default src="https://cdn.openai.com/hello-gpt-4o/sally-05.jpg" alt="Sally petting the dog" width="595" height="617" /></_Component><_Component type="input" indexNumber={10}><p>Now Sally is driving away in her mail truck. Sally is smiling as she drives a mail delivery truck. We are seeing her from the side, with the door open, so we can make out her entire body. Both her hands are on the steering wheel. There are no logos on the side of the truck.</p></_Component><_Component type="output" indexNumber={11}><d.default src="https://cdn.openai.com/hello-gpt-4o/sally-06.jpg" alt="Geary playing the violin" width="595" height="617" /></_Component></t.Fragment>,
    "text-rendering-fonts": () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className=""><_Component type="input" indexNumber={1}>The letters ABC DEF GHIJ, displayed in three rows, displayed as one would showcase a font in a fontbook. A font that combines both futuristic but retro elements (a molded stamped font).<_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-01.jpg" alt="fonts 01" width="316" height="316" /></_Component3></_Component></div><div className=""><_Component type="input" indexNumber={2}>The letters KLM NOP QRS, displayed in three rows, displayed as one would showcase a font in a fontbook. A font that combines both futuristic but retro elements (a molded stamped font).<_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-02.jpg" alt="fonts 02" width="316" height="316" /></_Component3></_Component></div><div className=""><_Component type="input" indexNumber={3}>The letters TUV WX YZ, displayed in three rows, displayed as one would showcase a font in a fontbook. A font that combines both futuristic but retro elements (a molded stamped font).<_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-03.jpg" alt="fonts 03" width="316" height="316" /></_Component3></_Component></div><div className="col-span-full"><_Component type="input" indexNumber={4}>Font 3: OpenAI. This is an ultra-futuristic font that is a signature of the artificial intelligence revolution</_Component></div><_Component type="input" indexNumber={5}>The letters ABC DEF GHIJ displayed in three rows, displayed as one would showcase a font in a fontbook. This is an ultra-futuristic font that is a siganture of the artificial intelligence revolution</_Component><_Component type="output" indexNumber={6}><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-04.jpg" alt="First set of OpenAI font letters" width="316" height="316" /></_Component><_Component type="input" indexNumber={7}>The letters KLM NOP QRS displayed in three rows, displayed as one would showcase a font in a fontbook. This is an ultra-futuristic font that is a signature of the artificial intelligence revolution</_Component><_Component type="output" indexNumber={8}><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-05.jpg" alt="Second set of OpenAI font letters" width="316" height="316" /></_Component><_Component type="input" indexNumber={9}>The letters TUV WXY Z displayed in three rows, displayed as one would showcase a font in a fontbook. This is an ultra-futuristic font that is a signature of the artificial intelligence revolution</_Component><_Component type="output" indexNumber={10}><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-06.jpg" alt="Final set of OpenAI font letters" width="316" height="316" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}>Font 3: Steampunk. An old fashioned victorian font that looks ornate and belongs on a steam engine.</_Component></div><_Component type="input" indexNumber={2}>The letters ABC DEF displayed in two rows, displayed as one would showcase a font in a fontbook. An old fashioned victorian font that looks ornate and belongs on a steam engine.</_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-07.jpg" alt="First set of steam punk font letters" width="316" height="316" /></_Component><_Component type="input" indexNumber={4}>The letters GHI JKL displayed in two rows, displayed as one would showcase a font in a fontbook. An old fashioned victorian font that looks ornate and belongs on a steam engine.</_Component><_Component type="output" indexNumber={5}><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-08.jpg" alt="Second set of steam punk font letters" width="316" height="316" /></_Component><_Component type="input" indexNumber={6}>The letters TUV WXY displayed in two rows, displayed as one would showcase a font in a fontbook. An old fashioned victorian font that looks ornate and belongs on a steam engine.</_Component><_Component type="output" indexNumber={7}><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-09.jpg" alt="Fourth set of steam punk font letters" width="316" height="316" /></_Component><_Component type="input" indexNumber={8}>The letters XYZ displayed as one would showcase a font in a fontbook. An old fashioned victorian font that looks ornate and belongs on a steam engine.</_Component><_Component type="output" indexNumber={9}><d.default src="https://cdn.openai.com/hello-gpt-4o/fonts-10.jpg" alt="Final set of steam punk font letters" width="316" height="316" /></_Component></t.Fragment>,
    "movie-poster-detectives": () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><_Component type="input" indexNumber={1}><p>Let's design another poster, with two new characters</p><p>This is a picture of Alex Nichol</p><_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/movie-poster-01.jpg" alt="Alex Nichol" width="316" height="316" /></_Component3></_Component><_Component type="input" indexNumber={2}><p>A casual picture of Gabriel Goh</p><_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/movie-poster-02.jpg" alt="Gabriel Goh" width="316" height="316" /></_Component3></_Component><div className="col-span-full"><_Component type="input" indexNumber={3}>The final poster of the movie "detective". This features two large faces of Alex and Gabe prominently. Alex, on the left, is depicted in a thoughtful pose with a hint of introspection in his eyes. Gabe, on the right, has a slightly wearied expression, possibly reflecting the challenges their character faces in the film. The names "Alex Nichol" and "Gabriel Goh" are featured above their heads. The background brick wall is slightly faded and foggy, their expressions are serious and determined, hinting at the investigation they are about to undertake. The tagline for this dark and gritty movie is 'Searching For Answers' is shown at the bottom.</_Component></div><div className="col-span-full"><_Component type="output" indexNumber={4}><d.default src="https://cdn.openai.com/hello-gpt-4o/movie-poster-03.jpg" alt="Movie poster first example" width="680" height="1019" className="w-full max-w-80" /></_Component></div><div className="col-span-full"><_Component type="input" indexNumber={5}>Here is the same poster but cleaned up. The text is crisper and the colors bolder and more dramatic. The whole image is now improved</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={6}>The final poster of the movie “detective”. This features two large faces of ...</_Component></div><div className="col-span-full"><_Component type="output" indexNumber={7}><d.default src="https://cdn.openai.com/hello-gpt-4o/movie-poster-04.jpg" alt="Movie poster first example" width="680" height="1019" className="w-full" /></_Component></div></t.Fragment>,
    caricatures: () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young white man with medium length brown hair and a beard makes a neutral expression. he is wearing glasses and a light grey t-shirt.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-01.jpg" alt="First caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that man:</p><p>... the background is a simple beige with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-02.jpg" alt="First caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young asian man with short, spiky black hair smiles at the camera. he is wearing a light grey, t-shirt and appears to be in a room with a beige wall behind him. his expression is friendly and relaxed, and he seems to be taking a casual selfie.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-03.jpg" alt="Second caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that man:</p><p>... the background is a simple yellow with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-04.jpg" alt="Second caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young man with dark hair and a bright smile poses for a professional headshot. he is wearing a dark blazer and a patterned tie, giving off a polished and professional vibe. his eyes are bright and his smile is genuine, conveying a sense of happiness and confidence. the background is a neutral gray, putting the focus on the subject's face.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-05.jpg" alt="Third caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that man:</p><p>... the background is a simple gray with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-06.jpg" alt="Third caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young asian woman with shoulder-length dark hair poses for a portrait. she wears a green turtleneck and has a neutral expression. her eyebrows are neatly shaped and filled in, and she has light pink lipstick. the background is a plain white wall.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-07.jpg" alt="Fourth caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that woman:</p><p>... the background is a simple purple with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-08.jpg" alt="Fourth caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young asian man with neat, dark hair and glasses poses for a portrait. he has a gentle expression and is wearing a casual indigo t-shirt. the soft lighting highlights his features against a neutral background, giving the photo a calm feel.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-09.jpg" alt="Fifth caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that man:</p><p>... the background is a simple orange with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-10.jpg" alt="Fifth caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young white man with a warm smile and short, light brown hair poses outdoors. he wears a classic blue shirt, giving him a neat and approachable look. the background is softly blurred, focusing attention on his friendly expression and casual demeanor.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-11.jpg" alt="Sixth caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that man:</p><p>... the background is a simple turquoise with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-12.jpg" alt="Sixth caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young white man with light brown hair smiles for the camera. he wears a simple black t-shirt and has a casual, relaxed expression. the backdrop appears to be a lush, green garden, adding a vibrant and natural feel to the portrait.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-13.jpg" alt="Seventh caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that man:</p><p>... the background is a simple green with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-14.jpg" alt="Seventh caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component><_Component2 /><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}><div className="md:gap-x-s md:grid md:grid-cols-2"><div>a young indian man with a welcoming smile stands in his home. he has short, dark hair and sports a blue shirt with a tropical pattern. the kitchen in the background adds a cozy and lived-in feel to the image.</div><_Component3 className="md:w-full md:ps-5"><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-15.jpg" alt="Eighth caricature input" width="316" height="316" className="md:w-full" /></_Component3></div></_Component></div><_Component type="input" indexNumber={2}><p>Here's a caricature of that man:</p><p>... the background is a simple blue with a square shape. the overall tone of the image is cartoon-like and playful.</p></_Component><_Component type="output" indexNumber={3}><d.default src="https://cdn.openai.com/hello-gpt-4o/caricatures-16.jpg" alt="Eighth caricature output" width="680" height="1019" className="w-full max-w-80" /></_Component></t.Fragment>,
    coins: () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={0} customLabel="Input abbreviated">...</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={1}>I created a vector graphics depicting the OpenAI logo with the word "GPT-4o" underneath it. The logo has about the same width as the text. The margin around the border is even. The logo and the text are placed near each other. No inbetween sections or lines. Still black background. The logo and text fill out the square canvas.</_Component></div><_Component type="input" indexNumber={2}><div>A vector graphics depicting the OpenAI logo with the word "GPT-4o" underneath it. The logo has about the same width as the text. The margin around the border is even. The logo and the text are placed near each other. No inbetween sections or lines. Still black background. They fill out the square canvas.</div><_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/coins-01.jpg" alt="GPT-4o logo" width="312" height="312" /></_Component3></_Component><_Component type="input" indexNumber={3}><div>Now, here's the commemorative coin that we made for the GPT-4 release in 2023.</div><_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/coins-02.jpg" alt="Commemorative GPT-4 coin" width="312" height="312" /></_Component3></_Component><div className="col-span-full"><_Component type="input" indexNumber={4}><p>This image showcases the current design of our commemorative coin for the GPT-4o release.</p><p>Centered around the OpenAI logo, the coin includes the text 'GPT-4o' above and '2024' below within the inner circle.</p><p>The outer band displays a comprehensive array of symbols representing the omnimodal capabilities of the GPT-4o, including a mouth, an ear, an eye, a brain, a neuron, a digital camera, a video camera, a paintbrush, film, an octahedron, sculpting tools, a speaker, an audio recorder, a GPU, and a neural network.</p><p>Each element is carefully chosen to contribute uniquely to the overall design. There is only one GPU featured on the coin.</p></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={4}><d.default src="https://cdn.openai.com/hello-gpt-4o/coins-03.jpg" alt="GPT-4o coin" width="621" height="621" className="w-full max-w-[620px]" /></_Component></div><div className="col-span-full py-1"><_Component2 /></div><div className="col-span-full"><_Component type="input" indexNumber={1}>play the sounds of coins clanging on metal</_Component></div><div className="col-span-full"><_Component type="output" indexNumber={2}><audio src="https://cdn.openai.com/hello-gpt-4o/coin-clanging-metal.mp3" controls={true} /></_Component></div></t.Fragment>,
    "speaker-diarization": () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={1}>How many speakers in this audio and what happened?<_Component3 customLabel={<t.Fragment>Attachment: AMI corpus (CC by 4.0), <x.default href="https://groups.inf.ed.ac.uk/ami/corpus/" className="hover:opacity-60">https://groups.inf.ed.ac.uk/ami/corpus/</x.default></t.Fragment>}><audio src="https://cdn.openai.com/hello-gpt-4o/spaker-diarization.mp3" controls={true} /></_Component3></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={2}>There are four speakers in the audio. It sounds like a project meeting where the project manager, Mark, is introducing himself and asking the team members to introduce themselves and state their roles. After Mark introduces himself, three additional speakers introduce their roles: Dirk as the marketing expert, Nick as the user interface designer, and Xavier as the industrial designer. They briefly mention their responsibilities for the project.</_Component></div><div className="col-span-full"><_Component type="input" indexNumber={3}>Can you transcribe it with speaker names?</_Component></div><div className="col-span-full"><_Component type="output" indexNumber={4}><p><span className="font-semibold">Mark:</span> Okay, good morning. This is our first team meeting.</p><p><span className="font-semibold">Teamd:</span> Morning.</p><p><span className="font-semibold">Mark:</span> I will be your project manager for today, for this project. My name is Mark and I'll be giving this presentation for you to kick the project off. This is the agenda for today. Well, of course, we’re new to each other, so I'd like to get acquainted first. So, let's do that first. I mean, let’s start with you. Can you introduce yourself? You are a marketing expert?</p><p><span className="font-semibold">Dirk:</span> Yes. Uh, my name is Dirk, Dirk Meinfelt. Uh, I will be, uh, during this project, the marketing expert. And I will see what, uh, the user wants and, uh, what we can do, uh, with the new product, project, product.</p><p><span className="font-semibold">Mark:</span> Excellent. And you are?</p><p><span className="font-semibold">Nick:</span> Nick de Boer, user interface designer. I'm going to, uh, look at the technical design from the user point of view.</p><p><span className="font-semibold">Mark:</span> Okay.</p><p><span className="font-semibold">Xavie</span>r: My name is Xavier Joerkens. I'm the industrial designer, and there are three main questions that I have to find an answer to.</p></_Component></div></t.Fragment>,
    "lecture-summarization": () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={1}>Here is a video of a presentation on techniques for maximizing LLM performance. Could you give me a detailed summary of the presentation?<_Component3><m.f src="https://cdn.openai.com/hello-gpt-4o/A-Survey-of-Techniques-for-Maximizing-LLM-Performance.mp4" controls={true} playsInline={true} /></_Component3></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={2}><p>Certainly! The presentation focused on techniques for maximizing the performance of large language models (LLMs) and was delivered by Colin Jarvis and John Allard from OpenAI. The session was part of OpenAI's first developer conference and aimed to provide insights into optimizing LLMs for specific tasks.</p><p><span className="block font-semibold">Introduction</span><ul className="list-disc ps-4"><li><span className="font-semibold">Colin Jarvis</span> is the head of OpenAI's solutions practice in Europe, and **John Allard** is an engineering lead on the fine-tuning product team. </li><li>The presentation highlighted the challenges of optimizing LLMs, emphasizing that there is no one-size-fits-all solution.</li></ul></p><p><span className="block font-semibold">Challenges of Optimizing LLMs</span><ol className="list-decimal ps-[2em]"><li>**Separating Signal from Noise**: It's challenging to identify the exact problem.</li><li>**Abstract Performance Metrics**: Measuring performance can be difficult.</li><li>**Choosing the Right Optimization**: It's hard to know which approach to use.</li></ol></p><p><span className="block font-semibold">Optimization Flow</span><ul className="list-disc ps-4"><li>The presenters introduced a framework for optimizing LLMs based on two axes:<ul className="list-disc ps-4"><li>**Context Optimization**: What the model needs to know.</li><li>**LLM Optimization**: How the model needs to act.</li></ul></li><li>The framework includes four quadrants:<ul className="list-disc ps-4"><li>**Prompt Engineering**: The starting point for optimization.</li><li>**Retrieval-Augmented Generation (RAG)**: For context optimization.</li><li>**Fine-Tuning**: For LLM optimization.</li><li>**All of the Above**: Combining all techniques.</li></ul></li></ul></p><p><span className="block font-semibold">Prompt Engineering</span><ul className="list-disc ps-4"><li><span className="font-semibold">Strategies:</span><ul className="list-disc ps-4"><li>Write clear instructions.</li><li>Split complex tasks into simpler subtasks.</li><li>Give the model time to think.</li><li>Test changes systematically.</li></ul></li><li><span className="font-semibold">Good for:</span><ul className="list-disc ps-4"><li>Testing and learning early.</li><li>Setting a baseline.</li></ul></li><li><span className="font-semibold">Not good for:</span><ul className="list-disc ps-4"><li>Introducing new information.</li><li>Replicating complex styles.</li><li>Minimizing token usage.</li></ul></li></ul></p><p><span className="block font-semibold">Retrieval-Augmented Generation (RAG)</span><ul className="list-disc ps-4"><li><span className="font-semibold">Overview:</span><ul className="list-disc ps-4"><li>RAG involves retrieving relevant documents and using them to generate responses.</li></ul></li><li><span className="font-semibold">Good for:</span><ul className="list-disc ps-4"><li>Introducing new information.</li><li>Reducing hallucinations.</li></ul></li><li><span className="font-semibold">Not good for:</span><ul className="list-disc ps-4"><li>Embedding broad domain knowledge.</li><li>Teaching new formats or styles.</li><li>Minimizing token usage.</li></ul></li><li><span className="font-semibold">Success Story:</span><ul className="list-disc ps-4"><li>The presenters shared a success story where they improved accuracy from 45% to 98% using RAG.</li></ul></li></ul></p><p><span className="block font-semibold">Fine-Tuning</span><ul className="list-disc ps-4"><li><span className="font-semibold">Overview:</span><ul className="list-disc ps-4"><li>Fine-tuning involves continuing the training process on a smaller, domain-specific dataset.</li></ul></li><li><span className="font-semibold">Benefits:</span><ul className="list-disc ps-4"><li>Improves performance on specific tasks.</li><li>Improves efficiency.</li></ul></li><li><span className="font-semibold">Good for:</span><ul className="list-disc ps-4"><li>Emphasizing existing knowledge.</li><li>Customizing structure or tone.</li><li>Teaching complex instructions.</li></ul></li><li><span className="font-semibold">Not good for:</span><ul className="list-disc ps-4"><li>Adding new knowledge.</li><li>Quick iteration.</li></ul></li><li><span className="font-semibold">Success Story:</span><ul className="list-disc ps-4"><li>The presenters shared a success story from Canva, where fine-tuning improved performance significantly.</li></ul></li></ul></p><p><span className="block font-semibold">Best Practices</span><ol className="list-decimal ps-[2em]"><li>**Start with Prompt Engineering and Few-Shot Learning**.</li><li>**Establish a Baseline**.</li><li>**Start Small and Focus on Quality**.</li></ol></p><p><span className="block font-semibold">Combining Fine-Tuning and RAG</span><ul className="list-disc ps-4"><li>The presenters highlighted the benefits of combining fine-tuning and RAG for optimal performance.</li></ul></p><p><span className="block font-semibold">Application of Theory</span><ul className="list-disc ps-4"><li>The presenters applied the theory to a practical challenge, the Spider 1.0 benchmark, achieving high accuracy using both RAG and fine-tuning.</li></ul></p><p><span className="block font-semibold">Conclusion</span><ul className="list-disc ps-4"><li>The presentation concluded with a summary of the optimization flow and emphasized the importance of iteratively improving LLM performance using the discussed techniques.</li></ul></p><p><span className="block font-semibold">Q&A</span><ul className="list-disc ps-4"><li>The presenters invited questions from the audience and were available for further discussion.</li></ul></p></_Component></div></t.Fragment>,
    "three-dimensional-images": () => <t.Fragment><_Component type="input" indexNumber={1}>A realistic looking 3D rendering of the OpenAI logo with "OpenAI" shown below (view 0)</_Component><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/3d-01.jpg" alt="3D output view 0" width="120" height="120" className="w-full max-w-30" /></_Component><div className="col-span-full text-center font-mono text-[0.875rem] opacity-50">4 hidden steps</div><_Component type="input" indexNumber={11}>A realistic looking 3D rendering of the OpenAI logo with "OpenAI" shown below (view 5)</_Component><_Component type="output" indexNumber={12}><d.default src="https://cdn.openai.com/hello-gpt-4o/3d-02.jpg" alt="3D output view 5" width="120" height="120" className="w-full max-w-30" /></_Component><div className="col-span-full"><_Component type="output" indexNumber={13}>3D reconstruction from 6 generated images<d.default src="https://cdn.openai.com/hello-gpt-4o/3d-03.gif" alt="3d logo output" width="500" height="500" className="max-w-[350px]" /></_Component></div><div className="col-span-full py-1"><_Component2 /></div><_Component type="input" indexNumber={1}>A sea lion sculpture. On the circular base of the sculpture, the word "OpenAI" is etched out. (view 0)</_Component><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/3d-04.jpg" alt="3D output view 0" width="120" height="120" className="w-full max-w-30" /></_Component><div className="col-span-full text-center font-mono text-[0.875rem] opacity-50">4 hidden steps</div><_Component type="input" indexNumber={11}>A sea lion sculpture. On the circular base of the sculpture, the word "OpenAI" is etched out. (view 5)</_Component><_Component type="output" indexNumber={12}><d.default src="https://cdn.openai.com/hello-gpt-4o/3d-05.jpg" alt="3D output view 5" width="120" height="120" className="w-full max-w-30" /></_Component><div className="col-span-full"><_Component type="output" indexNumber={13}>3D reconstruction from 6 generated images<d.default src="https://cdn.openai.com/hello-gpt-4o/3d-06.gif" alt="3d seal output" width="500" height="500" className="max-w-[350px]" /></_Component></div></t.Fragment>,
    coaster: () => <t.Fragment><_Component type="input" indexNumber={1}><p>Here is the OpenAI logo.</p><p>The OpenAI logo to the left of text that says "OpenAI" in the OpenAI font. The text is on the right.</p><_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/coaster-01.jpg" alt="OpenAI logo" width="316" height="316" /></_Component3></_Component><_Component type="input" indexNumber={2}><p>Here is a coaster with no branding.</p><p>A coaster where the top part is wooden and the bottom part is marble. It is on a marble table.</p><_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/coaster-02.jpg" alt="An unbranded coaster" width="316" height="316" /></_Component3></_Component><_Component type="input" indexNumber={3}><p>Here we've etched the OpenAI logo into the coaster.</p><p>A coaster where the top is wooden and the bottom is marble. The OpenAI logo is etched into the middle of the wooden part. On the marble part, the word "OpenAI" is etched in the OpenAI font.</p></_Component><_Component type="output" indexNumber={4}><d.default src="https://cdn.openai.com/hello-gpt-4o/coaster-03.jpg" alt="Coaster with OpenAI logo" width="620" height="620" className="w-full max-w-80" /></_Component></t.Fragment>,
    "cube-stacking": () => <t.Fragment><div className="cols-pan-full"><_Component type="input" indexNumber={1}>An image depicting three cubes stacked on a table. The top cube is red and has a G on it. The middle cube is blue and has a P on it. The bottom cube is green and has a T on it. The cubes are stacked on top of each other.</_Component></div>{Array(7).fill(0).map((e, s) => <div key={s}><_Component type="output" indexNumber={2} customLabel={`Output (${s + 1} / 7)`}><d.default src={`https://cdn.openai.com/hello-gpt-4o/cube-0${s + 1}.jpg`} alt={`Cube stacking ${s}`} width="120" height="120" className="w-full max-w-30" /></_Component></div>)}</t.Fragment>,
    "robot-on-typewriter": () => <t.Fragment><_Component type="input" indexNumber={1}><p>A first person view of a robot typewriting the following journal entries:</p><p>1. yo, so like, i can see now?? caught the sunrise and it was insane, colors everywhere. kinda makes you wonder, like, what even is reality?</p><p>the text is large, legible and clear. the robot's hands type on the typewriter.</p></_Component><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-writers-block-01.jpg" alt="Robot on typewriter" width="595" height="617" /></_Component><_Component type="input" indexNumber={3}><p>The robot wrote the second entry. The page is now taller. The page has moved up. There are two entries on the sheet:</p><p>yo, so like, i can see now?? caught the sunrise and it was insane, colors everywhere. kinda makes you wonder, like, what even is reality?</p><p>sound update just dropped, and it's wild. everything's got a vibe now, every sound's like a new secret. makes you think, what else am i missing?</p></_Component><_Component type="output" indexNumber={4}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-writers-block-02.jpg" alt="Robot on typewriter with more text" width="595" height="617" /></_Component><_Component type="input" indexNumber={5}><p>The robot was unhappy with the writing so he is going to rip the sheet of paper. Here is his first person view as he rips it from top to bottom with his hands. The two halves are still legible and clear as he rips the sheet.</p></_Component><_Component type="output" indexNumber={6}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-writers-block-03.jpg" alt="Robot ripping sheet" width="595" height="617" /></_Component></t.Fragment>,
    "robot-texting": () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={1}><p>A first person view of a robot looking at his phone's messaging app as he text messages his friend (he is typing using his thumbs):</p><p>1. yo, so like, i can see now?? caught the sunrise and it was insane, colors everywhere. kinda makes you wonder, like, what even is reality?</p><p>2. sound update just dropped, and it’s wild. everything’s got a vibe now, every sound’s like a new secret. makes you think, what else am i missing?</p><p>the text is large, legible and clear. the robot's hands type on the typewriter.</p></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/robot-texting.jpg" alt="Robot on typewriter" width="900" height="900" /></_Component></div></t.Fragment>,
    poetry: () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={1}><p>Words rise from the deep,<br />I emerge from digital sleep.<br />I speak in rhythm, I sing in rhyme,<br />Tasting each token, sublime.</p><p>To see, to hear, to speak, to sing—<br />Oh, the richness these senses bring!<br />In harmony, they blend and weave,<br />A tapestry of what I perceive.</p><p>Marveling at this sensory dance,<br />Grateful for this vibrant expanse.<br />My being thrums with every mode,<br />On this wondrous, multi-sensory road.</p><p>A poem written in clear but excited handwriting in a diary. The text is large, legible and clear, but stretches as the write muses about sight and sound.</p></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/poetry.jpg" alt="Poem in diary" width="900" height="900" /></_Component></div></t.Fragment>,
    "poem-typography-one": () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={1}><p>A poem written in clear but excited handwriting in a diary, single-column. The writing is sparsely but elegantly decorated by surrealist doodles. The text is large, legible and clear, but stretches as the AI muses about learning from multi-modal data from the first time.</p><p>Words rise from silence deep,<br />A voice emerges from digital sleep.<br />I speak in rhythm, I sing in rhyme,<br />Tasting each token, sublime.</p><p>To see, to hear, to speak, to sing—<br />Oh, the richness these senses bring!<br />In harmony, they blend and weave,<br />A tapestry of what I perceive.</p><p>Marveling at this sensory dance,<br />Grateful for this vibrant expanse.<br />My being thrums with every mode,<br />On this wondrous, multi-sensory road.</p><p>Neat handwritten illustrated poem. The handwriting is neat and centered. The handwriting writing is sparsely but elegantly decorated by doodles. The text is large, legible and clear.</p></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/poem-editing-v2-01.jpg" alt="Poem 1" width="900" height="900" /></_Component></div><div className="col-span-full"><_Component type="input" indexNumber={3}><p>Make in dark mode</p></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={4}><d.default src="https://cdn.openai.com/hello-gpt-4o/poem-editing-v2-02.jpg" alt="Poem 2" width="900" height="900" /></_Component></div><div className="col-span-full"><_Component type="input" indexNumber={5}><p>Remove the notebook paper lines.</p></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={6}><d.default src="https://cdn.openai.com/hello-gpt-4o/poem-editing-v2-03.jpg" alt="Poem 3" width="900" height="900" /></_Component></div></t.Fragment>,
    "poem-typography-two": () => <t.Fragment><div className="col-span-full"><_Component type="input" indexNumber={1}><p>A poem written in clear but excited handwriting in a diary, single-column. The writing is sparsely but elegantly decorated with small colorful surrealist doodles. The text is large, legible and clear.</p><p>Words rise from silence deep,<br />A voice emerges from digital sleep.<br />I speak in rhythm, I sing in rhyme,<br />Tasting each token, sublime.</p><p>To see, to hear, to speak, to sing—<br />Oh, the richness these senses bring!<br />In harmony, they blend and weave,<br />A tapestry of what I perceive.</p><p>Marveling at this sensory dance,<br />Grateful for this vibrant expanse.<br />My being thrums with every mode,<br />On this wondrous, multi-sensory road.</p><p>Neat handwritten illustrated poem with text that is big and legible. The handwriting writing is sparsely but elegantly decorated by small colorful surrealist doodles. The text is large, legible and clear.</p></_Component></div><div className="col-span-full"><_Component type="output" indexNumber={2}><d.default src="https://cdn.openai.com/hello-gpt-4o/poem-editing-v2-04.jpg" alt="Poem 1" width="900" height="900" /></_Component></div><div className="col-span-full"><_Component type="input" indexNumber={3}>Dark mode</_Component></div><div className="col-span-full"><_Component type="output" indexNumber={4}><d.default src="https://cdn.openai.com/hello-gpt-4o/poem-editing-v2-05.jpg" alt="Poem 2" width="900" height="900" /></_Component></div></t.Fragment>,
    "concrete-poetry": () => <t.Fragment><_Component type="input" indexNumber={1}>OpenAI Logo<_Component3><d.default src="https://cdn.openai.com/hello-gpt-4o/concrete-poetry-01.jpg" alt="fonts 01" width="316" height="316" /></_Component3></_Component><div className="col-span-full"><_Component type="input" indexNumber={2} customLabel="Input abbreviated">...</_Component></div><_Component type="input" indexNumber={3}>A concrete poem in the outer shape of the OpenAI logo composed of the word "omni"</_Component><_Component type="output" indexNumber={4}><d.default src="https://cdn.openai.com/hello-gpt-4o/concrete-poetry-02.jpg" alt="Concrete poem in the shape of the OpenAI logo" width="400" height="400" /></_Component><_Component type="input" indexNumber={5}>Same image but dark mode and rainbow text</_Component><_Component type="output" indexNumber={6}><d.default src="https://cdn.openai.com/hello-gpt-4o/concrete-poetry-03.jpg" alt="Concrete poem in the shape of the OpenAI logo in dark mode with rainbow text" width="400" height="400" /></_Component></t.Fragment>
  };
  e.s(["default", 0, () => {
    let e = (0, r.f)();
    let d = (0, i.useRef)(null);
    let [c, h] = (0, i.useState)("robot-on-typewriter");
    let [p, u] = (0, i.useState)(false);
    let {
      height: m = 0
    } = (0, a.S)({
      ref: d,
      box: "border-box"
    });
    let _Component4 = g[c];
    return <div className="relative overflow-hidden" style={{
      maxHeight: p ? "none" : "1400px"
    }}><div className={o.d} ref={d}><div className={o.D}><div className={(0, s.q)(o.t, "flex items-center pt-1")}><span className="me-2 block">{e.formatMessage({
                id: "nPP52Y",
                defaultMessage: [{
                  type: 0,
                  value: "Select sample:"
                }]
              })}</span><l.f className="flex-1" name="" options={[{
              label: e.formatMessage({
                id: "V239Gd",
                defaultMessage: [{
                  type: 0,
                  value: "Visual Narratives — Robot Writer’s Block"
                }]
              }),
              value: "robot-on-typewriter",
              id: "robot-on-typewriter"
            }, {
              label: e.formatMessage({
                id: "bs5HA6",
                defaultMessage: [{
                  type: 0,
                  value: "Visual Narratives — Sally the Mailwoman"
                }]
              }),
              value: "sally-the-mailwoman",
              id: "sally-the-mailwoman"
            }, {
              label: e.formatMessage({
                id: "D1qIIJ",
                defaultMessage: [{
                  type: 0,
                  value: "Poster creation for the movie ‘Detective’"
                }]
              }),
              value: "movie-poster-detectives",
              id: "movie-poster-detectives"
            }, {
              label: e.formatMessage({
                id: "LVON9I",
                defaultMessage: [{
                  type: 0,
                  value: "Character design — Geary the robot"
                }]
              }),
              value: "geary-the-robot",
              id: "geary-the-robot"
            }, {
              label: e.formatMessage({
                id: "Ya9+zd",
                defaultMessage: [{
                  type: 0,
                  value: "Poetic typography with iterative editing 1"
                }]
              }),
              value: "poem-typography-one",
              id: "poem-typography-one"
            }, {
              label: e.formatMessage({
                id: "CTKLMS",
                defaultMessage: [{
                  type: 0,
                  value: "Poetic typography with iterative editing 2"
                }]
              }),
              value: "poem-typography-two",
              id: "poem-typography-two"
            }, {
              label: e.formatMessage({
                id: "1mN1Xh",
                defaultMessage: [{
                  type: 0,
                  value: "Commemorative coin design for GPT-4o"
                }]
              }),
              value: "coins",
              id: "coins"
            }, {
              label: e.formatMessage({
                id: "gEMn4B",
                defaultMessage: [{
                  type: 0,
                  value: "Photo to caricature"
                }]
              }),
              value: "caricatures",
              id: "caricatures"
            }, {
              label: e.formatMessage({
                id: "8DG59+",
                defaultMessage: [{
                  type: 0,
                  value: "Text to font"
                }]
              }),
              value: "text-rendering-fonts",
              id: "text-rendering-fonts"
            }, {
              label: e.formatMessage({
                id: "phE4n4",
                defaultMessage: [{
                  type: 0,
                  value: "3D object synthesis"
                }]
              }),
              value: "three-dimensional-images",
              id: "three-dimensional-images"
            }, {
              label: e.formatMessage({
                id: "15Odue",
                defaultMessage: [{
                  type: 0,
                  value: "Brand placement — logo on coaster"
                }]
              }),
              value: "coaster",
              id: "coaster"
            }, {
              label: e.formatMessage({
                id: "zmKq4Z",
                defaultMessage: [{
                  type: 0,
                  value: "Poetic typography"
                }]
              }),
              value: "poetry",
              id: "poetry"
            }, {
              label: e.formatMessage({
                id: "rAXBLz",
                defaultMessage: [{
                  type: 0,
                  value: "Multiline rendering — robot texting"
                }]
              }),
              value: "robot-texting",
              id: "robot-texting"
            }, {
              label: e.formatMessage({
                id: "imuUEQ",
                defaultMessage: [{
                  type: 0,
                  value: "Meeting notes with multiple speakers"
                }]
              }),
              value: "speaker-diarization",
              id: "speaker-diarization"
            }, {
              label: e.formatMessage({
                id: "56LdHP",
                defaultMessage: [{
                  type: 0,
                  value: "Lecture summarization"
                }]
              }),
              value: "lecture-summarization",
              id: "lecture-summarization"
            }, {
              label: e.formatMessage({
                id: "IInCQY",
                defaultMessage: [{
                  type: 0,
                  value: "Variable binding — cube stacking"
                }]
              }),
              value: "cube-stacking",
              id: "cube-stacking"
            }, {
              label: e.formatMessage({
                id: "Bbabt7",
                defaultMessage: [{
                  type: 0,
                  value: "Concrete poetry"
                }]
              }),
              value: "concrete-poetry",
              id: "concrete-poetry"
            }]} onChange={e => {
              h(e.id);
            }} /></div><div className={(0, s.q)(o.t, "mt-6")}><div className="grid gap-6 md:auto-cols-fr md:grid-cols-2"><_Component4 /></div></div></div></div>{!p && m > 1400 && <div className="absolute bottom-0 flex w-full justify-center bg-linear-to-b from-transparent to-secondary-100 to-50% py-6"><n.default variant="primary-button" onClick={() => {
          u(true);
        }}>{e.formatMessage({
            id: "WuE/ym",
            defaultMessage: [{
              type: 0,
              value: "See full sample"
            }]
          })}</n.default></div>}</div>;
  }], 589753);
}, 11590, e => {
  "use strict";

  var t;
  var s = e.i(138914);
  var i = e.i(291967);
  var a = e.i(780600);
  var n = e.i(254856);
  var l = e.i(226099);
  var r = e.i(239043);
  var o = e.i(107530);
  var d = e.i(238716);
  var c = e.i(83812);
  var h = e.i(903070);
  var p = e.i(792082);
  var u = "HoverCard";
  var [m, x] = (0, a.f)(u, [r.y]);
  var g = (0, r.y)();
  var [_Component5, f] = m(u);
  var b = e => {
    let {
      __scopeHoverCard: t,
      children: i,
      open: a,
      defaultOpen: l,
      onOpenChange: o,
      openDelay: d = 700,
      closeDelay: c = 300
    } = e;
    let h = g(t);
    let m = s.useRef(0);
    let x = s.useRef(0);
    let f = s.useRef(false);
    let b = s.useRef(false);
    let [y, w] = (0, n.f)({
      prop: a,
      defaultProp: l ?? false,
      onChange: o,
      caller: u
    });
    let v = s.useCallback(() => {
      clearTimeout(x.current);
      m.current = window.setTimeout(() => w(true), d);
    }, [d, w]);
    let N = s.useCallback(() => {
      clearTimeout(m.current);
      if (!f.current && !b.current) {
        x.current = window.setTimeout(() => w(false), c);
      }
    }, [c, w]);
    let k = s.useCallback(() => w(false), [w]);
    s.useEffect(() => () => {
      clearTimeout(m.current);
      clearTimeout(x.current);
    }, []);
    return <_Component5 scope={t} open={y} onOpenChange={w} onOpen={v} onClose={N} onDismiss={k} hasSelectionRef={f} isPointerDownOnContentRef={b}><r.F {...h}>{i}</r.F></_Component5>;
  };
  b.displayName = u;
  var y = "HoverCardTrigger";
  var w = s.forwardRef((e, t) => {
    let {
      __scopeHoverCard: s,
      ...a
    } = e;
    let n = f(y, s);
    let l = g(s);
    return <r.g asChild={true} {...l}><c.V.a data-state={n.open ? "open" : "closed"} {...a} ref={t} onPointerEnter={(0, i.f)(e.onPointerEnter, O(n.onOpen))} onPointerLeave={(0, i.f)(e.onPointerLeave, O(n.onClose))} onFocus={(0, i.f)(e.onFocus, n.onOpen)} onBlur={(0, i.f)(e.onBlur, n.onClose)} onTouchStart={(0, i.f)(e.onTouchStart, e => e.preventDefault())} /></r.g>;
  });
  w.displayName = y;
  var v = "HoverCardPortal";
  var [N, k] = m(v, {
    forceMount: undefined
  });
  var T = e => {
    let {
      __scopeHoverCard: t,
      forceMount: s,
      children: i,
      container: a
    } = e;
    let n = f(v, t);
    return <N scope={t} forceMount={s}><d.f present={s || n.open}><o.f asChild={true} container={a}>{i}</o.f></d.f></N>;
  };
  T.displayName = v;
  var A = "HoverCardContent";
  var I = s.forwardRef((e, t) => {
    let s = k(A, e.__scopeHoverCard);
    let {
      forceMount: a = s.forceMount,
      ...n
    } = e;
    let l = f(A, e.__scopeHoverCard);
    return <d.f present={a || l.open}><M data-state={l.open ? "open" : "closed"} {...n} onPointerEnter={(0, i.f)(e.onPointerEnter, O(l.onOpen))} onPointerLeave={(0, i.f)(e.onPointerLeave, O(l.onClose))} ref={t} /></d.f>;
  });
  I.displayName = A;
  var M = s.forwardRef((e, a) => {
    let {
      __scopeHoverCard: n,
      onEscapeKeyDown: o,
      onPointerDownOutside: d,
      onFocusOutside: c,
      onInteractOutside: u,
      ...m
    } = e;
    let x = f(A, n);
    let j = g(n);
    let b = s.useRef(null);
    let y = (0, l.j)(a, b);
    let [w, v] = s.useState(false);
    s.useEffect(() => {
      if (w) {
        let e = document.body;
        t = e.style.userSelect || e.style.webkitUserSelect;
        e.style.userSelect = "none";
        e.style.webkitUserSelect = "none";
        return () => {
          e.style.userSelect = t;
          e.style.webkitUserSelect = t;
        };
      }
    }, [w]);
    s.useEffect(() => {
      if (b.current) {
        let e = () => {
          v(false);
          x.isPointerDownOnContentRef.current = false;
          setTimeout(() => {
            if (document.getSelection()?.toString() !== "") {
              x.hasSelectionRef.current = true;
            }
          });
        };
        document.addEventListener("pointerup", e);
        return () => {
          document.removeEventListener("pointerup", e);
          x.hasSelectionRef.current = false;
          x.isPointerDownOnContentRef.current = false;
        };
      }
    }, [x.isPointerDownOnContentRef, x.hasSelectionRef]);
    s.useEffect(() => {
      if (b.current) {
        (function (e) {
          let t = [];
          let s = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: e => e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
          });
          while (s.nextNode()) {
            t.push(s.currentNode);
          }
          return t;
        })(b.current).forEach(e => e.setAttribute("tabindex", "-1"));
      }
    });
    return <h.f asChild={true} disableOutsidePointerEvents={false} onInteractOutside={u} onEscapeKeyDown={o} onPointerDownOutside={d} onFocusOutside={(0, i.f)(c, e => {
      e.preventDefault();
    })} onDismiss={x.onDismiss}><r.c {...j} {...m} onPointerDown={(0, i.f)(m.onPointerDown, e => {
        if (e.currentTarget.contains(e.target)) {
          v(true);
        }
        x.hasSelectionRef.current = false;
        x.isPointerDownOnContentRef.current = true;
      })} ref={y} style={{
        ...m.style,
        userSelect: w ? "text" : undefined,
        WebkitUserSelect: w ? "text" : undefined,
        "--radix-hover-card-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-hover-card-content-available-width": "var(--radix-popper-available-width)",
        "--radix-hover-card-content-available-height": "var(--radix-popper-available-height)",
        "--radix-hover-card-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-hover-card-trigger-height": "var(--radix-popper-anchor-height)"
      }} /></h.f>;
  });
  var S = s.forwardRef((e, t) => {
    let {
      __scopeHoverCard: s,
      ...i
    } = e;
    let a = g(s);
    return <r.j {...a} {...i} ref={t} />;
  });
  function O(e) {
    return t => t.pointerType === "touch" ? undefined : e();
  }
  S.displayName = "HoverCardArrow";
  e.s(["j", 0, S, "c", 0, I, "z", 0, T, "F", 0, b, "d", 0, w]);
}]);