/*
 * Cozy Spin-a-Yarn — Story Universe, 500+ Prompts, Narrative Templates & SVG Library
 * Official App: The cozy fun holiday visual spin-a-yarn game by Subin Khullar 🤔
 * ©️ Copyright 2026 Subin Khullar. All rights reserved.
 */

'use strict';

window.COZY_DATA = window.COZY_DATA || {};

window.COZY_DATA.COPYRIGHT = '©️ Copyright 2026 Subin Khullar. All rights reserved.';

window.COZY_DATA.GENRES = [
  {
    id: 'comedy',
    name: 'Comedy',
    icon: '😄',
    description: 'Playful mishaps, witty banter, slapstick surprises, and joyful laughter.',
    dnaBias: { comedy: 90, emotionalWarmth: 75, suspense: 20, pace: 72 },
    keywords: ['laugh', 'funny', 'silly', 'giggle', 'chaos', 'accident', 'pancake', 'clumsy', 'joke', 'prank', 'hiccup', 'mischief', 'ridiculous', 'comedy', 'bananas']
  },
  {
    id: 'romance',
    name: 'Romance',
    icon: '💖',
    description: 'Heartfelt connections, missed letters, warm glances, and sweet devotion.',
    dnaBias: { romance: 90, emotionalWarmth: 92, drama: 65, dialogue: 70 },
    keywords: ['love', 'heart', 'blush', 'letter', 'dance', 'crush', 'valentine', 'promise', 'hand', 'smile', 'date', 'kiss', 'affection', 'sweetheart', 'cherish']
  },
  {
    id: 'scifi',
    name: 'Science Fiction',
    icon: '🚀',
    description: 'Clever inventions, futuristic cities, friendly androids, and cosmic wonders.',
    dnaBias: { scifi: 92, mystery: 55, action: 62, complexity: 65 },
    keywords: ['robot', 'laser', 'starship', 'android', 'cyber', 'gadget', 'quantum', 'hologram', 'circuit', 'future', 'gravity', 'ai', 'sensor', 'orbit', 'lab']
  },
  {
    id: 'thriller',
    name: 'Thriller',
    icon: '⚡',
    description: 'Ticking clocks, daring escapes, high stakes, and breathless suspense.',
    dnaBias: { suspense: 92, action: 84, pace: 88, twistIntensity: 78 },
    keywords: ['countdown', 'chase', 'alarm', 'shadow', 'escape', 'urgent', 'footsteps', 'locked', 'danger', 'trap', 'rush', 'pulse', 'whisper', 'vanished', 'vault']
  },
  {
    id: 'mystery',
    name: 'Mystery',
    icon: '🔍',
    description: 'Hidden clues, curious riddles, secret passages, and clever revelations.',
    dnaBias: { mystery: 94, suspense: 70, twistIntensity: 80, complexity: 72 },
    keywords: ['clue', 'secret', 'riddle', 'hidden', 'missing', 'key', 'footprint', 'diary', 'cipher', 'attic', 'investigate', 'puzzle', 'suspect', 'lantern', 'code']
  },
  {
    id: 'drama',
    name: 'Drama',
    icon: '🎭',
    description: 'Meaningful choices, family crossroads, courage, and emotional truth.',
    dnaBias: { drama: 90, emotionalWarmth: 78, characterDev: 88, dialogue: 70 },
    keywords: ['truth', 'forgive', 'choice', 'tears', 'memory', 'proud', 'courage', 'family', 'promise', 'stage', 'letter', 'voice', 'dream', 'hope', 'change']
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    icon: '🪄',
    description: 'Enchanted realms, kindly wizards, ancient spells, and wondrous quests.',
    dnaBias: { fantasy: 94, emotionalWarmth: 70, adventure: 75, description: 72 },
    keywords: ['magic', 'wizard', 'spell', 'dragon', 'wand', 'kingdom', 'potion', 'elf', 'enchanted', 'crystal', 'cloak', 'myth', 'griffin', 'portal', 'rune']
  },
  {
    id: 'adventure',
    name: 'Adventure',
    icon: '🧭',
    description: 'Bold expeditions, uncharted maps, clever teamwork, and thrilling discoveries.',
    dnaBias: { action: 84, pace: 78, emotionalWarmth: 68, fantasy: 45 },
    keywords: ['map', 'compass', 'quest', 'island', 'mountain', 'journey', 'bridge', 'ship', 'explore', 'treasure', 'river', 'trail', 'expedition', 'climb', 'canyon']
  },
  {
    id: 'christmas',
    name: 'Christmas',
    icon: '🎄',
    description: 'Twinkling trees, Santa’s workshop, peppermint magic, and festive generosity.',
    dnaBias: { emotionalWarmth: 96, fantasy: 65, comedy: 60, romance: 30 },
    keywords: ['christmas', 'santa', 'reindeer', 'elf', 'sleigh', 'ornament', 'stocking', 'gingerbread', 'carol', 'wreath', 'mistletoe', 'tinsel', 'north pole', 'gift', 'eve']
  },
  {
    id: 'winter-holidays',
    name: 'Winter Holidays',
    icon: '❄️',
    description: 'Snowy cabins, cocoa mugs, ice festivals, glowing lanterns, and cosy firesides.',
    dnaBias: { emotionalWarmth: 92, description: 74, mystery: 45, comedy: 50 },
    keywords: ['snow', 'winter', 'cocoa', 'fireplace', 'scarf', 'ice', 'sled', 'cabin', 'frost', 'gloves', 'lantern', 'snowglobe', 'blizzard', 'aurora', 'sweater']
  },
  {
    id: 'family',
    name: 'Family',
    icon: '🏡',
    description: 'Grandparents, siblings, kitchen-table stories, heirlooms, and togetherness.',
    dnaBias: { emotionalWarmth: 95, comedy: 65, drama: 60, characterDev: 80 },
    keywords: ['grandma', 'grandpa', 'sister', 'brother', 'mom', 'dad', 'cousin', 'aunt', 'uncle', 'kitchen', 'album', 'dinner', 'home', 'heirloom', 'together']
  },
  {
    id: 'friendship',
    name: 'Friendship',
    icon: '🤝',
    description: 'Loyal companions, shared secrets, teamwork, and standing up for one another.',
    dnaBias: { emotionalWarmth: 90, comedy: 68, characterDev: 78, dialogue: 72 },
    keywords: ['friend', 'bestie', 'team', 'clubhouse', 'secret handshake', 'trust', 'bike', 'camp', 'partner', 'buddy', 'loyalty', 'share', 'help', 'pal', 'crew']
  },
  {
    id: 'magical-realism',
    name: 'Magical Realism',
    icon: '✨',
    description: 'Quiet everyday magic woven gently into ordinary neighbourhoods and lives.',
    dnaBias: { fantasy: 68, emotionalWarmth: 85, mystery: 60, description: 76 },
    keywords: ['bakery', 'umbrella', 'clock', 'rain', 'butterfly', 'shadow', 'postcard', 'teacup', 'garden', 'violin', 'ordinary', 'whisper', 'mirror', 'moonlight', 'wonder']
  },
  {
    id: 'time-travel',
    name: 'Time Travel',
    icon: '⏳',
    description: 'Ticking pocket watches, scrambled eras, paradox puzzles, and historical leaps.',
    dnaBias: { scifi: 80, mystery: 72, twistIntensity: 84, complexity: 78 },
    keywords: ['time', 'clock', 'watch', 'century', 'past', 'future', 'portal', 'era', 'paradox', 'yesterday', 'tomorrow', 'calendar', 'chronicle', 'hourglass', 'rewind']
  },
  {
    id: 'space-exploration',
    name: 'Space Exploration',
    icon: '🪐',
    description: 'Distant moons, comet miners, alien gardens, and cozy starship crews.',
    dnaBias: { scifi: 90, action: 68, emotionalWarmth: 65, description: 74 },
    keywords: ['planet', 'moon', 'comet', 'galaxy', 'asteroid', 'nebula', 'astronaut', 'rocket', 'rover', 'telescope', 'crater', 'alien', 'starlight', 'cosmos', 'colony']
  },
  {
    id: 'detective',
    name: 'Detective Stories',
    icon: '🕵️',
    description: 'Sharp notebooks, magnifying glasses, clever alibis, and solved capers.',
    dnaBias: { mystery: 95, suspense: 68, dialogue: 74, complexity: 75 },
    keywords: ['detective', 'notebook', 'magnifier', 'alibi', 'witness', 'case', 'culprit', 'inspector', 'evidence', 'clue', 'lock', 'briefcase', 'suspect', 'interview', 'solve']
  },
  {
    id: 'superheroes',
    name: 'Superheroes',
    icon: '🦸',
    description: 'Capes, quirky powers, secret identities, and community-saving teamwork.',
    dnaBias: { action: 88, comedy: 60, emotionalWarmth: 74, pace: 82 },
    keywords: ['hero', 'cape', 'power', 'mask', 'rescue', 'villain', 'city', 'shield', 'fly', 'gadget', 'sidekick', 'signal', 'invisible', 'super', 'save']
  },
  {
    id: 'fairy-tales',
    name: 'Fairy Tales',
    icon: '👑',
    description: 'Once-upon-a-time cottages, enchanted forests, clever bakers, and gentle morals.',
    dnaBias: { fantasy: 88, emotionalWarmth: 85, description: 75, comedy: 45 },
    keywords: ['once', 'kingdom', 'cottage', 'princess', 'prince', 'frog', 'tower', 'glass', 'crown', 'forest', 'giant', 'cobbler', 'wish', 'goose', 'enchantment']
  },
  {
    id: 'historical-fiction',
    name: 'Historical Fiction',
    icon: '📜',
    description: 'Steam trains, candlelit workshops, vintage post offices, and bygone bravery.',
    dnaBias: { drama: 78, emotionalWarmth: 76, description: 82, mystery: 50 },
    keywords: ['carriage', 'telegraph', 'lighthouse', 'victorian', 'steam', 'train', 'vintage', 'quill', 'museum', 'harbour', 'archive', '1920', '1890', 'cobblestone', 'lantern']
  },
  {
    id: 'animal-adventures',
    name: 'Animal Adventures',
    icon: '🦊',
    description: 'Clever foxes, brave dogs, woodland councils, and furry escapades.',
    dnaBias: { emotionalWarmth: 88, comedy: 72, action: 66, fantasy: 50 },
    keywords: ['fox', 'dog', 'cat', 'owl', 'squirrel', 'bear', 'rabbit', 'hedgehog', 'otter', 'paws', 'whiskers', 'burrow', 'flock', 'bark', 'feathers']
  },
  {
    id: 'school-adventures',
    name: 'School Adventures',
    icon: '🎒',
    description: 'Science fairs, secret lockers, spirited field trips, and recess legends.',
    dnaBias: { comedy: 78, mystery: 60, emotionalWarmth: 80, dialogue: 76 },
    keywords: ['school', 'classroom', 'locker', 'teacher', 'library', 'bus', 'science fair', 'chalkboard', 'backpack', 'principal', 'homework', 'recess', 'auditorium', 'club', 'bell']
  },
  {
    id: 'bedtime-stories',
    name: 'Bedtime Stories',
    icon: '🌙',
    description: 'Soothing starlight, sleepy clouds, gentle lullabies, and peaceful dreams.',
    dnaBias: { emotionalWarmth: 98, suspense: 8, pace: 28, description: 78 },
    keywords: ['moon', 'pillow', 'blanket', 'yawn', 'dream', 'cloud', 'starlight', 'lullaby', 'sleepy', 'quiet', 'twinkle', 'cradle', 'night', 'whisper', 'slumber']
  },
  {
    id: 'humorous-mysteries',
    name: 'Humorous Mysteries',
    icon: '🧐',
    description: 'Baffling capers packed with silly suspects, absurd clues, and big laughs.',
    dnaBias: { comedy: 88, mystery: 88, dialogue: 78, twistIntensity: 74 },
    keywords: ['pickle', 'goose', 'mustache', 'pie', 'missing', 'clue', 'sneeze', 'slipper', 'suspect', 'baffling', 'detective', 'giggle', 'absurd', 'noodle', 'caper']
  },
  {
    id: 'fantasy-romance',
    name: 'Fantasy Romance',
    icon: '🌹',
    description: 'Star-crossed spellcasters, enchanted balls, and magic awakened by affection.',
    dnaBias: { fantasy: 86, romance: 90, emotionalWarmth: 88, description: 78 },
    keywords: ['spell', 'enchanted', 'heart', 'ballroom', 'starlight', 'potion', 'knight', 'rose', 'destiny', 'charm', 'moonbeam', 'duet', 'vow', 'wings', 'blossom']
  },
  {
    id: 'scifi-thriller',
    name: 'Science Fiction Thriller',
    icon: '🛸',
    description: 'Rogue satellites, vanished signals, high-tension rescues, and cosmic twists.',
    dnaBias: { scifi: 88, suspense: 92, action: 82, twistIntensity: 86 },
    keywords: ['signal', 'airlock', 'oxygen', 'malware', 'satellite', 'simulation', 'override', 'beacon', 'reactor', 'breach', 'clone', 'orbital', 'cipher', 'alert', 'protocol']
  }
];

window.COZY_DATA.MIXER_INGREDIENTS = {
  mainCharacter: [
    'A forgetful wizard',
    'A robot afraid of thunderstorms',
    'A talking cat',
    'A young baker with sparkling flour',
    'A retired clockmaker',
    'A shy snow-globe collector',
    'A daring grandmother on a scooter',
    'A sleepy lighthouse keeper',
    'A detective who only works in slippers',
    'A clumsy superhero in training',
    'A polite dragon with stage fright',
    'A curious librarian with a brass key',
    'A teenage astronomer with a homemade telescope',
    'A postman who delivers letters to trees',
    'A squirrel convinced she is royalty',
    'A cheerful ghost trying to learn cooking',
    'A nervous time-travel apprentice',
    'A toy inventor who talks to wind-up penguins'
  ],
  supportingCharacter: [
    'a sarcastic parrot wearing a tiny scarf',
    'a twin sibling who never forgets a riddle',
    'an enthusiastic golden retriever with a magnifying glass',
    'a grumpy snowman who secretly loves poetry',
    'a holographic owl assistant',
    'a mischievous gingerbread sprite',
    'a wise bus driver who knows every shortcut',
    'a pocket-sized cloud that rains confetti',
    'a former rival who brings warm soup',
    'a grandmotherly starship mechanic',
    'a pair of bickering garden gnomes',
    'a shy musical fox',
    'a junior reporter carrying three notebooks',
    'an overly dramatic theatre squirrel',
    'a clockwork mouse with impeccable manners',
    'a friendly alien tourist clutching a guidebook'
  ],
  storyWorld: [
    'a magical library',
    'a village where nobody can lie',
    'a snow-dusted mountain train',
    'a floating bakery above the clouds',
    'a malfunctioning spaceship',
    'a cozy coastal town during a winter festival',
    'an underground clockwork city',
    'a schoolhouse where doors lead to different centuries',
    'an evergreen forest lit by lantern berries',
    'a moonlit botanical conservatory',
    'an orbital space station shaped like a teacup',
    'a bustling harbour market of whispering boats',
    'a quiet attic stuffed with forgotten maps',
    'a frost-covered castle heated by friendly dragons',
    'a submarine exploring a bioluminescent reef',
    'a cozy holiday workshop tucked inside a giant oak'
  ],
  specialObject: [
    'a mysterious Christmas present',
    'a clock running backwards',
    'a secret hidden in a snow globe',
    'a compass that points toward lost promises',
    'a teapot that pours liquid starlight',
    'an umbrella that catches spoken secrets',
    'a pocket watch that pauses raindrops',
    'a music box missing its final golden note',
    'a glowing postcard from fifty years ago',
    'a scarf knitted from aurora threads',
    'a notebook whose ink replies with advice',
    'a malfunctioning gravity boots prototype',
    'a jar of bottled summer laughter',
    'a brass telescope that shows yesterday',
    'a recipe card written in invisible peppermint ink',
    'a whistle that summons helpful woodland birds'
  ],
  centralProblem: [
    'all the town’s winter lights suddenly flicker out',
    'gravity starts reversing every Tuesday afternoon',
    'the annual holiday pie recipe vanishes mid-bake',
    'everyone wakes up speaking only in rhymes',
    'a precious heirloom must be returned before midnight',
    'two rival neighbours accidentally swap houses',
    'the bridge home dissolves into mist',
    'a starship engine refuses to run without music',
    'a secret doorway opens in the living room wall',
    'every clock in the valley freezes at 11:59 PM',
    'a lonely dragon accidentally snows in the whole town',
    'the library books begin walking off their shelves',
    'an important letter gets carried away by a gale',
    'a mysterious fog hides the way to the station',
    'someone switches all the town street signs overnight',
    'a birthday wish accidentally duplicates the family pet'
  ],
  emotionalTone: [
    'warm, cosy, and full of gentle wonder',
    'bubbly, mischievous, and laugh-out-loud silly',
    'tingling with mystery and fireside suspense',
    'tender, nostalgic, and deeply heartwarming',
    'breezy, adventurous, and uplifting',
    'sparkling with festive holiday cheer',
    'bittersweet yet glowing with quiet hope',
    'whimsical, dreamy, and comforting',
    'energetic, heroic, and inspiring',
    'playfully spooky without ever being scary'
  ],
  unexpectedEvent: [
    'a snowstorm turns every puddle into a mirror portal',
    'a hidden trapdoor opens beneath the cocoa counter',
    'an uninvited guest arrives riding a mechanical reindeer',
    'the villain reveals they were trying to bake a surprise gift',
    'a message appears written in frost on the windowpane',
    'an ordinary teacup suddenly starts levitating',
    'the map redraws itself while everyone blinks',
    'a long-lost cousin phones from an impossible year',
    'the town statue sneezes and drops a golden clue',
    'fireflies spell out a single urgent word in the dark',
    'all the cats in the neighbourhood hold an emergency meeting',
    'a comet drops a velvet parcel right onto the porch'
  ],
  storyGoal: [
    'reunite a divided family before the holiday bells ring',
    'solve the riddle and restore the missing magic',
    'deliver the mysterious parcel safely across the storm',
    'teach a grumpy rival the joy of sharing',
    'repair the broken machine before sunrise',
    'discover who left the anonymous acts of kindness',
    'earn enough trust to unlock the secret garden',
    'save the neighbourhood celebration from disaster',
    'find the courage to speak an honest truth',
    'guide a lost magical creature safely back home'
  ],
  resolutionStyle: [
    'a joyful fireside celebration with cocoa and laughter',
    'a clever last-second trick that delights everyone',
    'a heartwarming reconciliation and new tradition',
    'a bittersweet but hopeful farewell under the stars',
    'a comical triumph where chaos turns into applause',
    'a quiet, peaceful slumber as snow blankets the roof',
    'a surprising twist that opens the door to a new adventure',
    'a shared community feast celebrating everyone’s strengths'
  ]
};

window.COZY_DATA.PLOT_TWISTS = [
  { id: 'tw-01', text: 'A hidden secret is revealed.', category: 'mystery', effect: 'Uncovers a long-kept family or town secret that changes how everyone views the problem.' },
  { id: 'tw-02', text: 'The villain becomes an ally.', category: 'drama', effect: 'The apparent troublemaker steps forward with surprising kindness and crucial help.' },
  { id: 'tw-03', text: 'A magical object disappears.', category: 'fantasy', effect: 'Just when it is needed most, the key charm or gadget vanishes, forcing clever teamwork.' },
  { id: 'tw-04', text: 'Someone arrives from the future.', category: 'scifi', effect: 'A visitor steps out of a shimmering ripple carrying a warning—and a familiar trinket.' },
  { id: 'tw-05', text: 'A trusted character changes sides.', category: 'thriller', effect: 'An ally reveals a hidden motive, forcing the heroes to improvise a daring new plan.' },
  { id: 'tw-06', text: 'A mysterious message appears.', category: 'mystery', effect: 'Glowing words appear on parchment, frost, or a screen, pointing somewhere unexpected.' },
  { id: 'tw-07', text: 'The story moves to another world.', category: 'adventure', effect: 'A doorway, cloudbank, or tunnel transports the characters into an astonishing realm.' },
  { id: 'tw-08', text: 'An ordinary object gains magical powers.', category: 'magical-realism', effect: 'A humble kitchen spoon, scarf, or kettle awakens with delightful enchantment.' },
  { id: 'tw-09', text: 'The narrator discovers a surprising truth.', category: 'drama', effect: 'A detail overlooked from the very beginning turns out to be the real key to the story.' },
  { id: 'tw-10', text: 'A forgotten promise becomes important.', category: 'family', effect: 'An old vow remembered at the last second unlocks hearts—and the final obstacle.' },
  { id: 'tw-11', text: 'Two strangers realise they share the exact same heirloom.', category: 'family', effect: 'Matching lockets, recipes, or scars connect two characters across generations.' },
  { id: 'tw-12', text: 'The map was upside down the entire time.', category: 'comedy', effect: 'Flipping the clue reveals a hilarious mistake and the real destination right next door.' },
  { id: 'tw-13', text: 'Time skips backward by one crucial hour.', category: 'time-travel', effect: 'The characters get a rare second chance to fix one small misstep.' },
  { id: 'tw-14', text: 'An animal companion suddenly speaks in full sentences.', category: 'animal-adventures', effect: 'The quiet pet delivers the sharpest observation in the room.' },
  { id: 'tw-15', text: 'The storm clears to reveal an unexpected festive lantern parade.', category: 'christmas', effect: 'Neighbours and friends arrive together with warmth when hope felt dim.' },
  { id: 'tw-16', text: 'The locked chest contains only a mirror and a thank-you note.', category: 'fairy-tales', effect: 'True magic belonged to the friendships built along the journey.' },
  { id: 'tw-17', text: 'A disguised helper turns out to be a legendary hero.', category: 'superheroes', effect: 'The quiet baker or bus driver reveals extraordinary abilities just in time.' },
  { id: 'tw-18', text: 'The gravity or weather reverses for sixty seconds.', category: 'scifi', effect: 'Everything floats upward, allowing the team to reach the impossible ledge.' },
  { id: 'tw-19', text: 'A secret twin or lookalike swaps places to save the day.', category: 'humorous-mysteries', effect: 'Double-takes and comedic confusion outsmart the obstacle cleanly.' },
  { id: 'tw-20', text: 'The music box plays a melody only one character remembers.', category: 'romance', effect: 'A shared song sparks recognition and melts an icy misunderstanding.' },
  { id: 'tw-21', text: 'Every light in the city spells out a birthday or holiday wish.', category: 'winter-holidays', effect: 'What looked like a power failure turns out to be a coordinated surprise.' },
  { id: 'tw-22', text: 'The culprit was actually trying to rescue a lost creature.', category: 'detective', effect: 'The mysterious tracks lead to a wholesome rescue mission instead of a crime.' },
  { id: 'tw-23', text: 'The spaceship’s autopilot was following a childhood lullaby.', category: 'space-exploration', effect: 'Singing the tune unlocks the safe landing coordinates.' },
  { id: 'tw-24', text: 'A gentle snowfall erases the footprints and leaves golden sparkles behind.', category: 'bedtime-stories', effect: 'Peace settles over the scene as wonder replaces worry.' }
];

window.COZY_DATA.CIRCLE_CHALLENGES = [
  'Include a whispering teapot or whistling kettle!',
  'Someone must sneeze at a dramatic moment!',
  'Mention a warm peppermint treat or mug of hot cocoa!',
  'Add a clue hidden inside a mitten or pocket!',
  'Include a sound effect written out (like WHOOSH or DING-DONG)!',
  'Have a pet or woodland creature react to the scene!',
  'Mention something twinkling in soft gold or winter blue!',
  'Include a cheerful rhyme or short song line!',
  'Introduce a friendly misunderstanding that makes everyone laugh!',
  'Have two characters share or trade something meaningful!',
  'Mention a clock, bell, or countdown ticking gently!',
  'Add a sudden gust of snow, confetti, or autumn leaves!',
  'Include a secret handshake or code word!',
  'Describe a cosy smell (cinnamon, pine needles, fresh bread)!',
  'Have someone lose—and hilariously find—their hat or glasses!',
  'Include an unexpected compliment that brightens someone’s mood!',
  'Add a clever gadget or quirky piece of magic that misbehaves!',
  'Mention an old photograph, postcard, or heirloom!',
  'Have a character make a brave, kind choice!',
  'End your turn with a joyful cliffhanger or curious question!'
];

window.COZY_DATA.BADGES = [
  { id: 'story-explorer', name: 'Story Explorer', icon: '🧭', description: 'Created or saved your first story.' },
  { id: 'imagination-wizard', name: 'Imagination Wizard', icon: '🪄', description: 'Crafted 5 or more stories in the Story Studio.' },
  { id: 'mystery-maker', name: 'Mystery Maker', icon: '🔍', description: 'Wrote or generated a Mystery or Detective tale.' },
  { id: 'comedy-champion', name: 'Comedy Champion', icon: '😄', description: 'Brought laughter with a Comedy or Humorous Mystery.' },
  { id: 'family-storyteller', name: 'Family Storyteller', icon: '🏡', description: 'Completed a collaborative Family Story Circle tale.' },
  { id: 'plot-twist-master', name: 'Plot Twist Master', icon: '🎡', description: 'Spun the Plot Twist Wheel and wove a twist into a story.' },
  { id: 'dna-alchemist', name: 'Story DNA Alchemist', icon: '🧬', description: 'Analysed, remixed, or saved a Story DNA profile.' },
  { id: 'magical-mixer', name: 'Magical Mixer', icon: '🥣', description: 'Combined ingredients in the Magical Story Mixer.' },
  { id: 'storybook-creator', name: 'Storybook Creator', icon: '📚', description: 'Compiled a personalised Family Storybook.' }
];

window.COZY_DATA.STRUCTURES = {
  characterTypes: [
    'Curious Kid Inventor',
    'Kindly Wizard',
    'Clever Detective',
    'Brave Space Explorer',
    'Witty Talking Animal',
    'Warm-Hearted Grandparent',
    'Reluctant Superhero',
    'Cozy Holiday Elf',
    'Time-Travelling Historian',
    'Dreamy Baker',
    'Gentle Robot',
    'Royal Rebel'
  ],
  defaultNames: [
    'Clara', 'Milo', 'Pip', 'Grandpa Arthur', 'Nadia', 'Bramble',
    'Professor Sprout', 'Zara', 'Oliver', 'Juniper', 'Barnaby', 'Lumen'
  ],
  characterAttributes: [
    'resourceful and optimistic',
    'forgetful yet fiercely loyal',
    'observant and delightfully sarcastic',
    'shy around crowds but fearless for friends',
    'obsessed with lists, cocoa, and puzzles',
    'clumsy with gadgets yet brimming with heart'
  ],
  relationships: [
    'lifelong best friends',
    'bickering siblings who secretly admire each other',
    'grandparent and grandchild partners-in-wonder',
    'reluctant teammates thrown together by chance',
    'mentor and eager apprentice',
    'friendly neighbours sharing a secret'
  ],
  storyWorlds: [
    'Snowy Lantern Village',
    'Enchanted Clockwork Library',
    'Cosy Orbital Space Station',
    'Whispering Pine Forest',
    'Victorian Harbour Town',
    'Floating Cloud Bakery',
    'Secret Attic Kingdom',
    'Bustling Holiday Train Express'
  ],
  worldRules: [
    'Kindness makes lanterns glow brighter.',
    'Promises spoken at midnight become gently visible as golden threads.',
    'Every machine runs better when someone hums a happy tune.',
    'Animals understand human speech whenever it snows.',
    'Truth smells like cinnamon, while fibs turn hats bright polka-dot.',
    'Lost things always drift toward people who truly care for them.'
  ],
  plotStructures: [
    { id: 'classic-arc', name: 'Classic Cozy Journey (3-Act)' },
    { id: 'mystery-clues', name: 'Clue-by-Clue Investigation' },
    { id: 'holiday-miracle', name: 'Holiday Gathering & Miracle' },
    { id: 'comedy-snowball', name: 'Snowballing Comedy of Errors' },
    { id: 'quest-loop', name: 'Quest & Unexpected Return' },
    { id: 'bedtime-drift', name: 'Gentle Winding-Down Lullaby' }
  ],
  endingStyles: [
    'Heartwarming & Hopeful',
    'Joyful & Celebratory',
    'Clever & Surprising',
    'Hilarious & Lighthearted',
    'Peaceful & Sleepy',
    'Open Door for a Sequel'
  ],
  perspectives: [
    { id: 'third-limited', name: 'Third Person (Warm Storyteller)' },
    { id: 'first-person', name: 'First Person ("I" Narrator)' },
    { id: 'third-omniscient', name: 'Third Person (Playful All-Seeing)' }
  ]
};

window.COZY_DATA.NARRATIVE_TEMPLATES = {
  openings: {
    warm: [
      'Snowflakes drifted past the amber windowpanes like tiny postcards from winter, and inside the cosy room something extraordinary was already humming to life.',
      'Everyone in {world} knew that ordinary evenings rarely stayed ordinary for long—especially when kettle steam curled into the shape of a question mark.',
      'It began with a soft chime, the scent of warm spices, and a discovery tucked right where nobody had thought to look.'
    ],
    funny: [
      'In hindsight, letting {hero} near the {object} right before breakfast was probably a questionable decision.',
      'Nobody in {world} expected Tuesday to start with flying muffins, yet by nine o’clock everyone was ducking with polite enthusiasm.',
      'There are calm beginnings, dramatic beginnings, and then there is the kind of beginning where {hero} sneezes and accidentally wakes up {object}.'
    ],
    mystery: [
      'Three clues sat on the table beside {object}, and not a single one of them belonged in {world}.',
      'At twelve minutes past midnight, the footprints appeared—neatly leading straight up to {object} and vanishing into thin air.',
      'Nobody could explain why {world} suddenly went quiet, except for the faint ticking coming from {object}.'
    ],
    action: [
      'The alarm chimed, the floorboards hummed, and {hero} had exactly ten seconds to grab {object} before the adventure bolted out the door.',
      'No sooner had {hero} stepped into {world} than the wind whipped up and the race against the clock began.',
      'Sparks danced across {world} as {hero} and {ally} sprinted toward the glowing horizon.'
    ],
    bedtime: [
      'As the silver moon tucked {world} beneath a quilt of soft starlight, a gentle wonder blinked awake.',
      'The evening wind hummed a quiet lullaby over {world}, inviting {hero} to follow a trail of sleepy fireflies.',
      'Soft blankets, quiet sighs, and one last glowing dream waited patiently beside {object}.'
    ]
  },
  transitions: [
    'Before long,',
    'Just as they caught their breath,',
    'Meanwhile, tucked behind the scenes,',
    'With a shared glance and a deep breath,',
    'Then, quite without warning,',
    'Sure enough,'
  ],
  dialogueLines: {
    comedy: [
      '"Did that {object} just wink at us," asked {ally}, blinking twice, "or do I need a second mug of cocoa?"',
      '"In my defence," said {hero}, dusting sparkles off their sleeves, "the instructions were written upside down!"',
      '"Please tell me you have a plan," whispered {ally}. "I have half a plan and a biscuit," replied {hero} proudly.'
    ],
    mystery: [
      '"Look closely at the edges," murmured {hero}, holding {object} toward the light. "Someone wanted us to find this."',
      '"That timeline doesn’t add up," said {ally}, tapping a pencil against their notebook. "Where did the third clue go?"',
      '"Listen," whispered {hero}. "When the wind stops, you can still hear {object} humming."'
    ],
    warm: [
      '"We don’t have to fix everything alone," {ally} said gently, offering a warm smile. "We’re in this together."',
      '"Funny how the smallest thing can hold the biggest memory," {hero} reflected, cradling {object}.',
      '"No matter how winding the path gets," promised {ally}, "we will make it home in time."'
    ],
    adventure: [
      '"Hold tight!" called {hero} over the rushing wind. "We cross on three—one, two, NOW!"',
      '"See that shimmer past the ridge?" pointed {ally}. "That’s our goal—let’s move!"',
      '"I’ve read about places like {world}," gasped {hero}, "but nothing compares to seeing it alive."'
    ]
  },
  endings: {
    'Heartwarming & Hopeful': [
      'Back under a canopy of gentle lantern light, {hero} and {ally} raised their steaming mugs—knowing that the real treasure of {world} was the bond they had woven together.',
      'Warmth settled over {world} like a knitted blanket, and everyone agreed that this would be a story told around firesides for years to come.'
    ],
    'Joyful & Celebratory': [
      'Cheers, music, and twinkling laughter echoed across {world} as {hero} and {ally} celebrated a triumph sweeter than peppermint frosting.',
      'Confetti and snow danced together in the air while the whole community cheered for the unlikely heroes.'
    ],
    'Clever & Surprising': [
      'With one final wink at {object}, {hero} tucked the last puzzle piece into place—proving that a curious mind can outshine any storm.',
      'Even after the applause faded, {ally} noticed a tiny golden wink from {object}, hinting that one more secret was waiting quietly.'
    ],
    'Hilarious & Lighthearted': [
      'Eventually, all the runaway biscuits were rounded up, {hero} promised to label every button properly next time, and {ally} laughed until their cheeks hurt.',
      'Everything returned to normal—well, mostly normal, aside from {object} still occasionally humming opera tunes on Tuesdays.'
    ],
    'Peaceful & Sleepy': [
      'Slowly, the stars dimmed into soft velvet hush. {hero} curled beneath a cosy quilt, drifting peacefully into sweet dreams while {world} slumbered safely.',
      'One gentle yawn later, the lantern flickered down to a comforting amber glow, whispering goodnight to every dreamer.'
    ],
    'Open Door for a Sequel': [
      'Just as {hero} hung up their coat and smiled at {ally}, {object} gave one soft, unmistakable chime—and a brand-new map fluttered onto the table.',
      'Peace returned to {world} for the night, though both friends knew tomorrow would bring another wonderful yarn waiting to be spun.'
    ]
  },
  titlePatterns: {
    low: [
      'The Mystery of {object}',
      '{hero} and the {world}',
      'A Story of {world}',
      '{hero}’s {genre} Adventure',
      'The Secret of {object}'
    ],
    medium: [
      'The Whispering {object} of {world}',
      'When {hero} Met the {object}',
      'Lanterns Over {world}',
      'A Pinch of Wonder and {object}',
      'The Midnight Journey of {hero}'
    ],
    high: [
      'Never Trust a Backward {object} Before Cocoa',
      'Seven Sparkles, One {hero}, and the Great {world} Hullabaloo',
      'The Day {world} Forgot How Gravity Works',
      'Peppermint Clocks & The Secret of {hero}',
      'Chronicles of the Slightly Enchanted {object}'
    ]
  }
};
window.COZY_DATA.PROMPTS = [
  // 1. COMEDY (20)
  { id: 'com-01', category: 'comedy', age: 'all', tags: ['cooking', 'mishap'], text: 'A self-proclaimed master chef accidentally swaps the sugar jar for bubbly bath salts right before the mayor arrives for dinner.' },
  { id: 'com-02', category: 'comedy', age: 'kids', tags: ['pets', 'chaos'], text: 'A polite parrot memorises every phone ringtone in the house and stages an imaginary conference call with the family toaster.' },
  { id: 'com-03', category: 'comedy', age: 'all', tags: ['wedding', 'slapstick'], text: 'The ring bearer’s trained ferret decides the wedding bouquet makes an ideal getaway sled down the velvet aisle.' },
  { id: 'com-04', category: 'comedy', age: 'tweens', tags: ['invention', 'laundry'], text: 'An overengineered sock-folding machine becomes weirdly judgemental about mismatched polka dots and stages a closet strike.' },
  { id: 'com-05', category: 'comedy', age: 'all', tags: ['theatre', 'improv'], text: 'When the lead actor gets hiccups mid-monologue, the stage crew quietly tries to pass it off as avant-garde bird poetry.' },
  { id: 'com-06', category: 'comedy', age: 'kids', tags: ['baking', 'yeast'], text: 'Two siblings triple the yeast in grandma’s bread dough, forcing them to rescue the kitchen before the loaf fills the hallway.' },
  { id: 'com-07', category: 'comedy', age: 'all', tags: ['vacation', 'luggage'], text: 'A tidy accountant grabs the wrong suitcase at the station and discovers a travelling clown’s emergency squeaky-horn kit.' },
  { id: 'com-08', category: 'comedy', age: 'tweens', tags: ['neighbourhood', 'contest'], text: 'Two fiercely competitive neighbours turn a modest backyard pumpkin contest into a theatrical spectacle involving fog machines.' },
  { id: 'com-09', category: 'comedy', age: 'all', tags: ['babysitting', 'goose'], text: 'A teenager agrees to pet-sit a supposedly calm goose that immediately locks everyone out of the sunroom.' },
  { id: 'com-10', category: 'comedy', age: 'teens', tags: ['job', 'mascot'], text: 'On her first shift inside a giant taco costume, a shy teen has to chase a runaway parade float across three roundabouts.' },
  { id: 'com-11', category: 'comedy', age: 'all', tags: ['haircut', 'mirror'], text: 'An overly enthusiastic uncle insists he learned barbering from an online video and starts trimming bangs with kitchen shears.' },
  { id: 'com-12', category: 'comedy', age: 'kids', tags: ['zoo', 'hat'], text: 'A mischievous orangutan borrows the zookeeper’s whistle and tries to direct lunchtime traffic among the flamingos.' },
  { id: 'com-13', category: 'comedy', age: 'all', tags: ['driving', 'gps'], text: 'A family road trip goes wonderfully sideways when the car’s grumpy GPS insists on taking scenic detours for homemade pie.' },
  { id: 'com-14', category: 'comedy', age: 'tweens', tags: ['music', 'band'], text: 'Four friends who have never touched brass instruments enter a battle of the bands purely to win a lifetime supply of pretzels.' },
  { id: 'com-15', category: 'comedy', age: 'all', tags: ['gift', 'wrapping'], text: 'A well-meaning dad wraps a squeaky rubber chicken inside seven nested boxes just to confuse his curious niece.' },
  { id: 'com-16', category: 'comedy', age: 'teens', tags: ['museum', 'tour'], text: 'An accidental audio-guide mix-up makes visitors believe an ordinary fire extinguisher is a priceless 17th-century sculpture.' },
  { id: 'com-17', category: 'comedy', age: 'all', tags: ['snow', 'sled'], text: 'A dignified professor tries out his grandson’s greased toboggan and sets an unintended neighbourhood speed record.' },
  { id: 'com-18', category: 'comedy', age: 'kids', tags: ['pancakes', 'ceiling'], text: 'A dramatic pancake flip launches breakfast straight onto the ceiling fan, turning Saturday morning into an umbrella zone.' },
  { id: 'com-19', category: 'comedy', age: 'all', tags: ['bookstore', 'cat'], text: 'A sleepy bookshop cat keeps knocking romance novels into the astronomy section, baffling every earnest customer.' },
  { id: 'com-20', category: 'comedy', age: 'all', tags: ['magic-show', 'rabbit'], text: 'An amateur magician’s top hat produces forty-two woollen mittens instead of a bunny, delighting a freezing crowd.' },

  // 2. ROMANCE (20)
  { id: 'rom-01', category: 'romance', age: 'teens', tags: ['bookstore', 'notes'], text: 'Two shy regulars keep leaving gentle margin notes inside the same secondhand poetry book without ever meeting at the counter.' },
  { id: 'rom-02', category: 'romance', age: 'all', tags: ['bakery', 'winter'], text: 'Every snowy Friday, a tired violinist drops by a warm corner bakery, where the pastry chef saves one cinnamon brioche just for them.' },
  { id: 'rom-03', category: 'romance', age: 'teens', tags: ['letters', 'post'], text: 'A misdelivered holiday card leads two witty pen pals to spend all December trying to recognise each other on the commuter train.' },
  { id: 'rom-04', category: 'romance', age: 'all', tags: ['dance', 'umbrella'], text: 'Trapped under the same awning during a sudden cloudburst, two polite rivals discover they share a fondness for terrible puns.' },
  { id: 'rom-05', category: 'romance', age: 'teens', tags: ['gardening', 'balcony'], text: 'Adjacent apartment balconies become an unspoken duet as two neighbours trade basil seedlings and handwritten tea recipes across the railing.' },
  { id: 'rom-06', category: 'romance', age: 'all', tags: ['skating', 'lanterns'], text: 'A clumsy ice skater crashes gently into the rink’s volunteer cocoa server—and insists on paying back the spilled marshmallows.' },
  { id: 'rom-07', category: 'romance', age: 'teens', tags: ['astronomy', 'roof'], text: 'Two college stargazers reserve the same lonely observatory roof during a meteor shower and end up trading constellations for life stories.' },
  { id: 'rom-08', category: 'romance', age: 'all', tags: ['letters', 'grandparents'], text: 'While sorting attic trunks, grandchildren uncover fifty years of playful love letters between their grandparents—and one unanswered riddle.' },
  { id: 'rom-09', category: 'romance', age: 'teens', tags: ['festival', 'lantern'], text: 'Tasked with co-organising the town’s winter light parade, two perfectionists realise their constant debating hides genuine admiration.' },
  { id: 'rom-10', category: 'romance', age: 'all', tags: ['florist', 'tea'], text: 'A florist who speaks through bouquets and a quiet tea blender try to confess their feelings using only hibiscus and chamomile.' },
  { id: 'rom-11', category: 'romance', age: 'teens', tags: ['train', 'snow'], text: 'When a blizzard pauses an overnight scenic train, two strangers in the dining car invent a collaborative story to keep everyone smiling.' },
  { id: 'rom-12', category: 'romance', age: 'all', tags: ['dog', 'park'], text: 'Two stubbornly tangled leashes force two morning joggers to walk at dog-sniffing pace every sunrise for a month.' },
  { id: 'rom-13', category: 'romance', age: 'teens', tags: ['museum', 'art'], text: 'A museum night-guard and a mural restorer keep leaving tiny paper origami cranes beside each other’s thermos flasks.' },
  { id: 'rom-14', category: 'romance', age: 'all', tags: ['music', 'duet'], text: 'When the community choir’s pianist catches a cold, a shy cello player steps up and turns rehearsal into an unforgettable duet.' },
  { id: 'rom-15', category: 'romance', age: 'teens', tags: ['cafe', 'crossword'], text: 'Every Sunday morning, someone finishes only the hardest clues on a café newspaper crossword until the real puzzle solver arrives early.' },
  { id: 'rom-16', category: 'romance', age: 'all', tags: ['lighthouse', 'boat'], text: 'A harbour ferry captain and a lighthouse keeper flash gentle Morse-code jokes across the bay each foggy evening.' },
  { id: 'rom-17', category: 'romance', age: 'teens', tags: ['pottery', 'class'], text: 'Joined at a cramped pottery wheel during a holiday workshop, two total beginners create a lopsided mug—and a lasting spark.' },
  { id: 'rom-18', category: 'romance', age: 'all', tags: ['reunion', 'town'], text: 'Ten years after promising to meet at the village clocktower, both childhood friends arrive early carrying the same faded photo.' },
  { id: 'rom-19', category: 'romance', age: 'teens', tags: ['radio', 'midnight'], text: 'A quiet campus radio DJ receives song dedications every midnight from a listener who signs off only as "North Window."' },
  { id: 'rom-20', category: 'romance', age: 'all', tags: ['scarf', 'market'], text: 'At a bustling holiday market, two shoppers reach for the last hand-knitted cobalt scarf and decide to split the winter walk home.' },

  // 3. SCIENCE FICTION (20)
  { id: 'sci-01', category: 'scifi', age: 'all', tags: ['robot', 'thunder'], text: 'A solar-powered household robot develops an irrational fear of thunderstorms and builds a pillow fort out of charging cables.' },
  { id: 'sci-02', category: 'scifi', age: 'tweens', tags: ['hologram', 'pet'], text: 'A lonely kid’s programmable holographic puppy learns to jump out of its projector bracelet and leave glowing pawprints on real carpets.' },
  { id: 'sci-03', category: 'scifi', age: 'all', tags: ['ai', 'garden'], text: 'An orbital greenhouse AI becomes fiercely protective of a single heirloom strawberry plant as the station prepares to dock.' },
  { id: 'sci-04', category: 'scifi', age: 'teens', tags: ['memory', 'archive'], text: 'In a city where dreams can be recorded onto crystal discs, an archivist finds a cheerful memory that belongs to nobody alive.' },
  { id: 'sci-05', category: 'scifi', age: 'kids', tags: ['robot', 'baking'], text: 'A cleaning android downloads a vintage cookbook by mistake and begins sculpting mashed potatoes into miniature rockets.' },
  { id: 'sci-06', category: 'scifi', age: 'all', tags: ['weather', 'dome'], text: 'Under a glass Arctic dome city, the weather simulator glitches and rains harmless glow-in-the-dark snow for the first time in a century.' },
  { id: 'sci-07', category: 'scifi', age: 'tweens', tags: ['translator', 'birds'], text: 'A teen’s homemade acoustic translator suddenly decodes neighbourhood pigeon coos—revealing an intricate citywide snack economy.' },
  { id: 'sci-08', category: 'scifi', age: 'teens', tags: ['portal', 'commute'], text: 'A commuter subway train accidentally takes a quantum branch line and arrives twenty minutes earlier in a slightly friendlier universe.' },
  { id: 'sci-09', category: 'scifi', age: 'all', tags: ['clock', 'gravity'], text: 'A retired engineer invents anti-gravity slippers so her ageing joints can still dance around the living room on New Year’s Eve.' },
  { id: 'sci-10', category: 'scifi', age: 'tweens', tags: ['drone', 'delivery'], text: 'A fleet of autonomous winter delivery drones bands together to throw an unscheduled rooftop light show for a hospital ward.' },
  { id: 'sci-11', category: 'scifi', age: 'teens', tags: ['mirror', 'clone'], text: 'A smart bathroom mirror starts offering remarkably thoughtful life advice—and refuses to explain where its wisdom comes from.' },
  { id: 'sci-12', category: 'scifi', age: 'all', tags: ['ocean', 'submarine'], text: 'Deep beneath Europa’s ice crust, a solar engineer discovers bioluminescent jellyfish pulsing in rhythmic Morse code.' },
  { id: 'sci-13', category: 'scifi', age: 'kids', tags: ['backpack', 'jet'], text: 'A clumsy fourth-grader tests a prototype zero-friction backpack that sends her gliding gently across every hallway floor.' },
  { id: 'sci-14', category: 'scifi', age: 'teens', tags: ['library', 'chip'], text: 'When digital archives suffer a solar flare blackout, one town’s quirky android librarian becomes the sole keeper of human fairy tales.' },
  { id: 'sci-15', category: 'scifi', age: 'all', tags: ['music', 'synth'], text: 'An interstellar radio dish picks up a jaunty brass-band polka coming from an empty stretch of deep space.' },
  { id: 'sci-16', category: 'scifi', age: 'tweens', tags: ['bicycle', 'energy'], text: 'Every pedal stroke on a boy’s junkyard bicycle briefly illuminates forgotten neon signs throughout his sleepy neighbourhood.' },
  { id: 'sci-17', category: 'scifi', age: 'teens', tags: ['colony', 'snow'], text: 'Settlers on a warm desert exoplanet build an elaborate snow-making chamber just so their children can experience building a snowman.' },
  { id: 'sci-18', category: 'scifi', age: 'all', tags: ['clockwork', 'pet'], text: 'An antique mechanical fox found in a scrapyard wakes up with a solar heart and insists on helping fix broken appliances.' },
  { id: 'sci-19', category: 'scifi', age: 'teens', tags: ['dream', 'network'], text: 'Two engineers debugging a sleep-tracking satellite accidentally link their playlists together across three time zones.' },
  { id: 'sci-20', category: 'scifi', age: 'all', tags: ['printer', 'toys'], text: 'A malfunctioning 3D toy printer starts adding tiny smiling hats to every replacement bolt and mug handle it produces.' },

  // 4. THRILLER (20)
  { id: 'thr-01', category: 'thriller', age: 'teens', tags: ['train', 'countdown'], text: 'With forty minutes before a mountain avalanche blocks the pass, two conductors must uncouple a stalled freight car in blinding snow.' },
  { id: 'thr-02', category: 'thriller', age: 'tweens', tags: ['museum', 'lockdown'], text: 'Trapped inside a natural history museum after closing, two cousins hear heavy footsteps echoing down the dinosaur hall.' },
  { id: 'thr-03', category: 'thriller', age: 'teens', tags: ['lighthouse', 'storm'], text: 'When the coastal radio tower goes dead during a howling gale, a teenager climbs the slick lighthouse stairs to light the emergency beacon.' },
  { id: 'thr-04', category: 'thriller', age: 'tweens', tags: ['cipher', 'countdown'], text: 'A cryptic timer starts counting down inside a locked community vault, and the only clues are etched onto four brass ornaments.' },
  { id: 'thr-05', category: 'thriller', age: 'teens', tags: ['river', 'rescue'], text: 'A sudden thaw threatens an old wooden footbridge while a rescue dog and her handler sprint across from the far bank.' },
  { id: 'thr-06', category: 'thriller', age: 'all', tags: ['blackout', 'elevator'], text: 'During a citywide power outage, three total strangers stuck in an observatory elevator race to calm a panicked orchestra violinist.' },
  { id: 'thr-07', category: 'thriller', age: 'teens', tags: ['archive', 'chase'], text: 'Someone replaces a rare historical map at the city hall exhibit with a clever forgery—and only the intern noticed the wet ink.' },
  { id: 'thr-08', category: 'thriller', age: 'tweens', tags: ['escape', 'maze'], text: 'The annual winter hedge maze closes early in thickening fog, leaving two siblings racing by flashlight toward the exit chimes.' },
  { id: 'thr-09', category: 'thriller', age: 'teens', tags: ['dam', 'alert'], text: 'An overnight telemetry intern spots a dangerous pressure spike at the valley reservoir—with only a bicycle to warn the sleeping village.' },
  { id: 'thr-10', category: 'thriller', age: 'all', tags: ['cabin', 'blizzard'], text: 'A flickering lantern outside an isolated mountain cabin signals stranded travellers just as the storm shutters blow loose.' },
  { id: 'thr-11', category: 'thriller', age: 'teens', tags: ['ferry', 'fog'], text: 'On a foggy harbour crossing, the ferry’s compass spins wildly right as the foghorn of a massive cargo ship sounds nearby.' },
  { id: 'thr-12', category: 'thriller', age: 'tweens', tags: ['keys', 'clocktower'], text: 'With ten minutes to midnight, a girl scales the creaking clocktower stairs to retrieve the jammed chime pin before New Year’s bells.' },
  { id: 'thr-13', category: 'thriller', age: 'teens', tags: ['package', 'courier'], text: 'A bicycle courier realises the unmarked wooden box she must deliver across town contains a fragile vaccine vial warming too fast.' },
  { id: 'thr-14', category: 'thriller', age: 'all', tags: ['mine', 'echo'], text: 'Following a lost puppy into an abandoned slate tunnel, two friends must navigate rising spring water using only chalk marks.' },
  { id: 'thr-15', category: 'thriller', age: 'teens', tags: ['signal', 'radio'], text: 'Late at night, a ham radio operator picks up a faint emergency distress call coming from a snowed-in alpine weather station.' },
  { id: 'thr-16', category: 'thriller', age: 'tweens', tags: ['library', 'vault'], text: 'A security sensor trips in the rare-book basement, locking the exit doors while water begins seeping beneath a burst radiator.' },
  { id: 'thr-17', category: 'thriller', age: 'teens', tags: ['balloon', 'wind'], text: 'A tethered festival hot-air balloon snaps its mooring line at dusk, lifting two volunteers high above the misty pine valley.' },
  { id: 'thr-18', category: 'thriller', age: 'all', tags: ['ice', 'pond'], text: 'Hearing a sharp crack across the frozen lake, a quick-thinking skier uses her scarf and trekking poles to coordinate a daring rescue.' },
  { id: 'thr-19', category: 'thriller', age: 'teens', tags: ['code', 'server'], text: 'Minutes before the town’s winter festival begins, a rogue glitch begins shutting down every streetlamp block by block.' },
  { id: 'thr-20', category: 'thriller', age: 'tweens', tags: ['sled', 'ridge'], text: 'When the rescue sled’s lantern flickers out halfway down Whitepine Ridge, the team must trust their dog’s instincts in total darkness.' },

  // 5. MYSTERY (20)
  { id: 'mys-01', category: 'mystery', age: 'all', tags: ['snowglobe', 'attic'], text: 'Shaking an antique brass snow globe reveals a miniature key tucked inside—that somehow matches a hidden drawer in the kitchen pantry.' },
  { id: 'mys-02', category: 'mystery', age: 'kids', tags: ['footprints', 'flour'], text: 'Tiny footprints dusted in cinnamon sugar lead from the cooling rack straight up to the grandfather clock and vanish.' },
  { id: 'mys-03', category: 'mystery', age: 'all', tags: ['clock', 'midnight'], text: 'Every wristwatch in Maplewood stops at 8:14 PM on Tuesday, except for one pocket watch that starts ticking backward.' },
  { id: 'mys-04', category: 'mystery', age: 'tweens', tags: ['library', 'bookmark'], text: 'Pressed inside an overdue 1954 atlas sits a handwritten riddle naming three landmarks around town that no longer appear on maps.' },
  { id: 'mys-05', category: 'mystery', age: 'all', tags: ['lighthouse', 'bell'], text: 'On foggy nights, an unlit bell buoy out in the cove rings seven times even though the harbourmaster removed its clapper years ago.' },
  { id: 'mys-06', category: 'mystery', age: 'teens', tags: ['diary', 'lock'], text: 'Renovating an old bakery reveals a bricked-up dumbwaiter holding a velvet diary and a brass token stamped with tomorrow’s date.' },
  { id: 'mys-07', category: 'mystery', age: 'kids', tags: ['scarecrow', 'hat'], text: 'Every night, the garden scarecrow appears wearing a different neighbour’s missing woollen scarf neatly knotted around its neck.' },
  { id: 'mys-08', category: 'mystery', age: 'all', tags: ['postcard', 'train'], text: 'A blank postcard arrives in the morning mail smelling faintly of roasted chestnuts and bearing a 1927 railway postmark.' },
  { id: 'mys-09', category: 'mystery', age: 'tweens', tags: ['treehouse', 'code'], text: 'Carved under a loose floorboard in an abandoned oak treehouse is a checkerboard grid filled with glowing constellations.' },
  { id: 'mys-10', category: 'mystery', age: 'all', tags: ['piano', 'notes'], text: 'Whenever rain taps the conservatory roof, the dusty upright piano softly plays three bars of an unrecorded family lullaby.' },
  { id: 'mys-11', category: 'mystery', age: 'teens', tags: ['mirror', 'fog'], text: 'Each time steam fogs up the hall mirror, a faint geometric symbol appears on the glass, pointing toward the conservatory.' },
  { id: 'mys-12', category: 'mystery', age: 'all', tags: ['village', 'lights'], text: 'On the longest night of winter, anonymous golden lanterns appear on every doorstep in town—each tied to a custom kindness note.' },
  { id: 'mys-13', category: 'mystery', age: 'kids', tags: ['sandbox', 'coins'], text: 'Every Saturday morning, seven polished copper buttons appear arranged in a smiling crescent inside the schoolyard garden.' },
  { id: 'mys-14', category: 'mystery', age: 'tweens', tags: ['theatre', 'curtain'], text: 'Behind the velvet backdrop of an old cinema, stagehands uncover a painted door leading to a forgotten dressing room.' },
  { id: 'mys-15', category: 'mystery', age: 'all', tags: ['teapot', 'steam'], text: 'An heirloom silver teapot refuses to pour unless someone asks it a question about the village’s vanished founding charter.' },
  { id: 'mys-16', category: 'mystery', age: 'teens', tags: ['cipher', 'chess'], text: 'Two strangers play a long-distance chess game via chalk marks on a park bench—until one move spells out an urgent coordinates code.' },
  { id: 'mys-17', category: 'mystery', age: 'all', tags: ['snow', 'garden'], text: 'Even in the deepest January freeze, one square foot of snow in the courtyard melts into spring clover every morning.' },
  { id: 'mys-18', category: 'mystery', age: 'tweens', tags: ['key', 'station'], text: 'Inside an old brass coat pocket at the thrift store sits a luggage claim ticket for a train station closed forty years ago.' },
  { id: 'mys-19', category: 'mystery', age: 'all', tags: ['owl', 'ribbon'], text: 'A snow-white barn owl drops a silver ribbon beside the kitchen window every Thursday at dusk, waiting patiently for a reply.' },
  { id: 'mys-20', category: 'mystery', age: 'teens', tags: ['painting', 'frame'], text: 'While dusting an oil landscape of a quiet harbour, a student notices a tiny painted lighthouse that wasn’t there last week.' },

  // 6. DRAMA (20)
  { id: 'dra-01', category: 'drama', age: 'all', tags: ['orchestra', 'courage'], text: 'A nervous young violinist must step in as concertmaster on opening night while her grandfather watches proudly from the balcony.' },
  { id: 'dra-02', category: 'drama', age: 'teens', tags: ['bakery', 'legacy'], text: 'To save a beloved neighbourhood bakery from closing, three estranged cousins reunite over flour sacks and half-remembered recipes.' },
  { id: 'dra-03', category: 'drama', age: 'all', tags: ['letters', 'forgiveness'], text: 'After years of quiet misunderstanding, two stubborn brothers meet at their childhood fishing pier carrying the same battered tackle box.' },
  { id: 'dra-04', category: 'drama', age: 'tweens', tags: ['move', 'garden'], text: 'Preparing to move across the country, a twelve-year-old tries to decide who in the street deserves stewardship of her rooftop garden.' },
  { id: 'dra-05', category: 'drama', age: 'all', tags: ['stage', 'voice'], text: 'A quiet backstage sound tech finds the courage to speak up when a miscommunication threatens to cancel the community winter play.' },
  { id: 'dra-06', category: 'drama', age: 'teens', tags: ['journal', 'memory'], text: 'Helping her grandmother organise faded photo albums uncovers an inspiring sacrifice that changed their entire family’s path.' },
  { id: 'dra-07', category: 'drama', age: 'all', tags: ['lighthouse', 'retirement'], text: 'On his final shift before automation takes over, a veteran station master teaches a rookie apprentice the unspoken language of the sea.' },
  { id: 'dra-08', category: 'drama', age: 'tweens', tags: ['art', 'contest'], text: 'When her painting is accidentally smudged before judging, a young artist turns the mishap into an honest portrait of resilience.' },
  { id: 'dra-09', category: 'drama', age: 'teens', tags: ['choir', 'home'], text: 'Snowbound at an airport on holiday eve, a weary musician organises an impromptu hallway sing-along that heals strangers’ loneliness.' },
  { id: 'dra-10', category: 'drama', age: 'all', tags: ['quilt', 'heirloom'], text: 'Stitching a patchwork memory quilt from donated coats brings an entire apartment building together through shared stories.' },
  { id: 'dra-11', category: 'drama', age: 'teens', tags: ['chess', 'mentor'], text: 'An undefeated park chess champion realises her toughest opponent is the quiet apprentice she taught three winters ago.' },
  { id: 'dra-12', category: 'drama', age: 'all', tags: ['hospital', 'lantern'], text: 'A hospital custodian secretly leaves tiny folded paper stars on night-shift nurses’ carts during the busiest week of December.' },
  { id: 'dra-13', category: 'drama', age: 'tweens', tags: ['race', 'friendship'], text: 'Midway through the big cross-country race, a frontrunner stops to help a fallen rival reach the finish line together.' },
  { id: 'dra-14', category: 'drama', age: 'teens', tags: ['bookstore', 'rain'], text: 'Two longtime neighbours who lost touch over a fence dispute shelter together inside a closing bookshop during a winter downpour.' },
  { id: 'dra-15', category: 'drama', age: 'all', tags: ['clock', 'repair'], text: 'A watchmaker who fixes broken timepieces for everyone in town discovers the hardest thing to mend is an apology left too late.' },
  { id: 'dra-16', category: 'drama', age: 'tweens', tags: ['piano', 'recital'], text: 'Forgetting the sheet music mid-recital pushes a perfectionist student to improvise from the heart for the very first time.' },
  { id: 'dra-17', category: 'drama', age: 'teens', tags: ['harvest', 'storm'], text: 'After an early frost threatens the community orchard, townsfolk gather at dawn with blankets, lanterns, and determination.' },
  { id: 'dra-18', category: 'drama', age: 'all', tags: ['train', 'farewell'], text: 'On a quiet platform bathed in lantern light, a father slips a handwritten notebook of kitchen tips into his daughter’s coat pocket.' },
  { id: 'dra-19', category: 'drama', age: 'teens', tags: ['speech', 'truth'], text: 'Chosen to give the town’s founder’s day speech, a student discovers an overlooked hero in the archives who deserves the spotlight.' },
  { id: 'dra-20', category: 'drama', age: 'all', tags: ['violin', 'window'], text: 'An elderly composer who stopped playing after losing his hearing discovers he can still feel his granddaughter’s cello through the floorboards.' },

  // 7. FANTASY (20)
  { id: 'fan-01', category: 'fantasy', age: 'all', tags: ['wizard', 'tea'], text: 'A forgetful wizard accidentally brews his morning earl grey with starlight dust, causing every teacup in the tower to float like balloons.' },
  { id: 'fan-02', category: 'fantasy', age: 'kids', tags: ['dragon', 'baking'], text: 'A pint-sized dragon with mild hiccups opens a marshmallow-toasting stall at the enchanted village winter market.' },
  { id: 'fan-03', category: 'fantasy', age: 'all', tags: ['library', 'books'], text: 'Inside a sprawling candlelit library, stories occasionally sneak out of their bindings at midnight and act out scenes in the aisles.' },
  { id: 'fan-04', category: 'fantasy', age: 'tweens', tags: ['compass', 'forest'], text: 'An apprentice cartographer inherits a silver compass that refuses to point north, instead spinning straight toward forgotten promises.' },
  { id: 'fan-05', category: 'fantasy', age: 'all', tags: ['broom', 'apprentice'], text: 'A flying broomstick tired of high-speed chases begs its apprentice rider for a calm sightseeing tour over autumn orchards.' },
  { id: 'fan-06', category: 'fantasy', age: 'teens', tags: ['cloak', 'starlight'], text: 'Woven from captured aurora ribbons, a traveller’s cloak changes colour whenever someone nearby speaks an unspoken truth.' },
  { id: 'fan-07', category: 'fantasy', age: 'kids', tags: ['cloud', 'shepherd'], text: 'A young sky-shepherd accidentally loses one fluffy cumulus sheep, which drifts down and naps inside the village belltower.' },
  { id: 'fan-08', category: 'fantasy', age: 'all', tags: ['potion', 'laughter'], text: 'An apothecary tries to bottle pure winter coziness, only to discover the secret ingredient is a grandmother’s terrible knock-knock joke.' },
  { id: 'fan-09', category: 'fantasy', age: 'tweens', tags: ['bridge', 'lantern'], text: 'Once every solstice, a misty bridge appears across Mirror Lake, letting travellers trade one regret for a pocketful of courage.' },
  { id: 'fan-10', category: 'fantasy', age: 'all', tags: ['quill', 'ink'], text: 'Every map drawn with a certain peacock feather quill magically sprouts tiny miniature trees and moving boats on the parchment.' },
  { id: 'fan-11', category: 'fantasy', age: 'teens', tags: ['castle', 'echo'], text: 'In a mountain fortress where echoes linger for decades, a young scholar searches the halls for the lost laugh of a vanished queen.' },
  { id: 'fan-12', category: 'fantasy', age: 'kids', tags: ['gnome', 'boots'], text: 'A pair of enchanted gardening boots insists on taking its sleepy owner straight to every dandelion in need of watering.' },
  { id: 'fan-13', category: 'fantasy', age: 'all', tags: ['griffin', 'mail'], text: 'A clumsy young griffin training for the royal postal service keeps delivering letters to whoever looks like they need cheering up.' },
  { id: 'fan-14', category: 'fantasy', age: 'tweens', tags: ['crystal', 'cave'], text: 'Beneath the frost-covered hills, glowing singing crystals harmonise whenever two friends resolve an argument honestly.' },
  { id: 'fan-15', category: 'fantasy', age: 'all', tags: ['kettle', 'witch'], text: 'A retired hedge-witch trades her spellbook for a cosy teashop where each herbal blend grants five minutes of childhood wonder.' },
  { id: 'fan-16', category: 'fantasy', age: 'teens', tags: ['shadow', 'tailor'], text: 'A clever moonlight tailor discovers how to mend torn shadows with silver thread, restoring courage to frightened travellers.' },
  { id: 'fan-17', category: 'fantasy', age: 'kids', tags: ['unicorn', 'glitter'], text: 'A shy woodland unicorn sneezes harmless golden sparkles every time it smells peppermint candy canes.' },
  { id: 'fan-18', category: 'fantasy', age: 'all', tags: ['door', 'inn'], text: 'At the Crossroads Inn, every bedroom door opens onto a different peaceful landscape depending on what the guest misses most.' },
  { id: 'fan-19', category: 'fantasy', age: 'tweens', tags: ['bell', 'frost'], text: 'When the Frost King forgets to ring winter awake, three woodland sprites borrow a brass sleigh bell to remind the snowflakes.' },
  { id: 'fan-20', category: 'fantasy', age: 'all', tags: ['lantern', 'phoenix'], text: 'A pocket-sized ember phoenix prefers curling up inside a baker’s apron pocket rather than soaring over fiery volcanoes.' },

  // 8. ADVENTURE (20)
  { id: 'adv-01', category: 'adventure', age: 'all', tags: ['map', 'island'], text: 'Tucked inside a driftwood bottle washes up a waterproof map leading to an uncharted tide-pool cove glowing with sea glass.' },
  { id: 'adv-02', category: 'adventure', age: 'tweens', tags: ['balloon', 'mountains'], text: 'Riding a patched patchwork hot-air balloon, two siblings race crosswinds to deliver medicine to a snowbound mountain school.' },
  { id: 'adv-03', category: 'adventure', age: 'kids', tags: ['treehouse', 'bridge'], text: 'Three neighbourhood explorers build a rope-and-pulley bridge across Whispering Creek to rescue a stranded wooden toy boat.' },
  { id: 'adv-04', category: 'adventure', age: 'all', tags: ['train', 'express'], text: 'Aboard a brass-fitted winter express climbing the Alps, passengers discover the luggage car hides an antique explorer’s chest.' },
  { id: 'adv-05', category: 'adventure', age: 'tweens', tags: ['canyon', 'raft'], text: 'Steering a bright yellow inflatable raft through sunlit sandstone canyons, cousins follow carved rock symbols to a hidden waterfall.' },
  { id: 'adv-06', category: 'adventure', age: 'all', tags: ['sailing', 'compass'], text: 'When the harbour fog rolls in thick as pudding, a young sailor relies on bird calls and wave rhythm to guide her boat home.' },
  { id: 'adv-07', category: 'adventure', age: 'teens', tags: ['mountain', 'observatory'], text: 'Trekking above the timberline before dusk, a photography club races to reach an abandoned stone lookout before the aurora blooms.' },
  { id: 'adv-08', category: 'adventure', age: 'kids', tags: ['backyard', 'treasure'], text: 'Armed with colanders as helmets and a cardboard telescope, backyard adventurers follow Grandpa’s rhyming clues to a buried tin.' },
  { id: 'adv-09', category: 'adventure', age: 'all', tags: ['desert', 'caravan'], text: 'Following migrating starlight across singing dunes, a young guide leads a tea caravan toward an ancient oasis spring.' },
  { id: 'adv-10', category: 'adventure', age: 'tweens', tags: ['cave', 'kayak'], text: 'Paddling clear kayaks into a sea cave at low tide reveals emerald pools shimmering with ancient sunken ship lanterns.' },
  { id: 'adv-11', category: 'adventure', age: 'all', tags: ['bicycle', 'coast'], text: 'Two best friends set out on vintage bicycles with picnic baskets to visit every wooden lighthouse along the northern peninsula.' },
  { id: 'adv-12', category: 'adventure', age: 'teens', tags: ['glacier', 'sled'], text: 'With the supply plane grounded, a teen musher and her cheerful husky team cross sixty miles of frozen fjord under starlight.' },
  { id: 'adv-13', category: 'adventure', age: 'kids', tags: ['kite', 'cliff'], text: 'A runaway dragon-shaped kite pulls two cousins on a joyful chase across rolling meadows right up to a forgotten windmill.' },
  { id: 'adv-14', category: 'adventure', age: 'all', tags: ['jungle', 'botany'], text: 'Deep in a misty cloud forest, a botanist and her sketchpad-toting nephew search for a rare orchid that blooms only at sunrise.' },
  { id: 'adv-15', category: 'adventure', age: 'tweens', tags: ['tunnel', 'castle'], text: 'During a rainy holiday tour, a crumbling stone cellar staircase leads explorers to an underground canal lined with dry-docked rowboats.' },
  { id: 'adv-16', category: 'adventure', age: 'all', tags: ['riverboat', 'jazz'], text: 'A paddlewheel riverboat racing toward the New Orleans lantern parade must navigate shifting sandbars using only old river lore.' },
  { id: 'adv-17', category: 'adventure', age: 'teens', tags: ['island', 'radio'], text: 'Stranded gently on a tidal island after losing their oars, four friends build a driftwood solar beacon and an unforgettable camp.' },
  { id: 'adv-18', category: 'adventure', age: 'kids', tags: ['forest', 'acorn'], text: 'Following a trail of painted golden acorns through Pinewood Park leads a scout troop straight to a giant hollow-oak picnic hall.' },
  { id: 'adv-19', category: 'adventure', age: 'all', tags: ['archipelago', 'mail'], text: 'Hopping between tiny granite islands in a bright red dinghy, the summer post carrier turns every delivery into a mini-expedition.' },
  { id: 'adv-20', category: 'adventure', age: 'tweens', tags: ['summit', 'bell'], text: 'Legend says whoever rings the mossy bronze bell atop Misty Peak on solstice noon will hear their echo answer from tomorrow.' },

  // 9. CHRISTMAS (20)
  { id: 'xmas-01', category: 'christmas', age: 'all', tags: ['present', 'mystery'], text: 'Beneath the twinkling tree sits a mysterious velvet-wrapped Christmas present with no name tag—that gently hums a carol when shaken.' },
  { id: 'xmas-02', category: 'christmas', age: 'kids', tags: ['reindeer', 'scarf'], text: 'A young reindeer misplaces his favourite striped scarf on Christmas Eve and recruits the workshop penguins for a sleigh-shed search.' },
  { id: 'xmas-03', category: 'christmas', age: 'all', tags: ['ornament', 'family'], text: 'Hanging the cracked glass star ornament triggers a gentle glow that lets a child glimpse the Christmas her grandparents first met.' },
  { id: 'xmas-04', category: 'christmas', age: 'kids', tags: ['gingerbread', 'village'], text: 'Just after midnight on Christmas Eve, the frosting villagers inside a homemade gingerbread town wake up to inspect the living room.' },
  { id: 'xmas-05', category: 'christmas', age: 'all', tags: ['santa', 'blueprint'], text: 'Santa’s workshop invents a high-tech cookie-crumb vacuum that accidentally tries to tidy up every stocking before morning.' },
  { id: 'xmas-06', category: 'christmas', age: 'tweens', tags: ['carolers', 'snow'], text: 'When a power cut dims the town square tree, neighbourhood carolers form a lantern chain from porch to porch until the whole street glows.' },
  { id: 'xmas-07', category: 'christmas', age: 'all', tags: ['stocking', 'puppy'], text: 'A mischievous golden puppy decides that all five fireplace stockings are giant woollen toys meant to be redistributed under the sofa.' },
  { id: 'xmas-08', category: 'christmas', age: 'kids', tags: ['elf', 'workshop'], text: 'An apprentice elf who can only build slightly lopsided toys discovers his crooked rocking horse becomes a child’s absolute treasure.' },
  { id: 'xmas-09', category: 'christmas', age: 'all', tags: ['train', 'tree'], text: 'The tiny model train circling the base of the Christmas tree suddenly expands just enough to invite two sleepy toys aboard.' },
  { id: 'xmas-10', category: 'christmas', age: 'teens', tags: ['market', 'secret-santa'], text: 'An anonymous Secret Santa gift swap across a quiet apartment building connects lonely neighbours into one bustling Christmas feast.' },
  { id: 'xmas-11', category: 'christmas', age: 'all', tags: ['bells', 'sleigh'], text: 'When one silver sleigh bell falls into a suburban snowbank, a sharp-eyed owl teams up with two kids to return it skyward.' },
  { id: 'xmas-12', category: 'christmas', age: 'kids', tags: ['snowman', 'carrot'], text: 'Every snowman in Frostberry Lane starts mysteriously wearing a tiny tinsel crown on Christmas morning—except the mayor’s lawn.' },
  { id: 'xmas-13', category: 'christmas', age: 'all', tags: ['cocoa', 'recipe'], text: 'Grandpa insists the secret to Christmas Eve hot chocolate is singing two verses of Jingle Bells while stirring clockwise.' },
  { id: 'xmas-14', category: 'christmas', age: 'tweens', tags: ['post-office', 'letters'], text: 'Volunteering at the North Pole Mail Desk, two cousins find a letter from 1968 and set out to deliver its belated wish.' },
  { id: 'xmas-15', category: 'christmas', age: 'all', tags: ['wreath', 'robin'], text: 'A tiny red-breasted robin builds her winter nest right inside the evergreen front-door wreath, delaying every noisy delivery.' },
  { id: 'xmas-16', category: 'christmas', age: 'kids', tags: ['peppermint', 'bridge'], text: 'To cross Peppermint Creek before Santa’s checklist closes, three clever workshop mice engineer a bridge of candy canes and ribbon.' },
  { id: 'xmas-17', category: 'christmas', age: 'all', tags: ['airport', 'christmas-eve'], text: 'Stranded by snow on December 24th, travellers transform Terminal B with paper snowflakes, suitcase drums, and shared holiday treats.' },
  { id: 'xmas-18', category: 'christmas', age: 'tweens', tags: ['lighthouse', 'star'], text: 'A coastal village rigs a giant glowing star atop their harbour lighthouse to guide fishing boats home for Christmas morning.' },
  { id: 'xmas-19', category: 'christmas', age: 'all', tags: ['music-box', 'eve'], text: 'Winding up an antique Christmas music box slows down the ticking clock just enough for a hurried family to savour dinner together.' },
  { id: 'xmas-20', category: 'christmas', age: 'all', tags: ['pine', 'tradition'], text: 'Instead of cutting down a tree, a clever family adopts an outdoor spruce in the courtyard and decorates it with edible birdseed garlands.' },

  // 10. WINTER HOLIDAYS (20)
  { id: 'win-01', category: 'winter-holidays', age: 'all', tags: ['cabin', 'fireplace'], text: 'Snowed inside a cosy cedar cabin with no Wi-Fi, three generations invent a candlelit shadow-puppet theatre by the hearth.' },
  { id: 'win-02', category: 'winter-holidays', age: 'kids', tags: ['snowglobe', 'secret'], text: 'Peering into a frosty snow globe reveals a miniature skating rink where the tiny skaters actually wave back when you tap the glass.' },
  { id: 'win-03', category: 'winter-holidays', age: 'all', tags: ['aurora', 'train'], text: 'Passengers aboard the Midnight Aurora Express sip spiced cider while emerald ribbons of northern lights ripple above the snowy pines.' },
  { id: 'win-04', category: 'winter-holidays', age: 'tweens', tags: ['ice-sculpture', 'festival'], text: 'Two rival winter festival teams discover their ice sculptures have melted slightly into one magnificent accidental snow dragon.' },
  { id: 'win-05', category: 'winter-holidays', age: 'all', tags: ['sweater', 'knitting'], text: 'A grandmother’s endlessly lengthening holiday sweater grows so warm and cheerful it turns into a living-room blanket fort for six.' },
  { id: 'win-06', category: 'winter-holidays', age: 'kids', tags: ['penguin', 'mittens'], text: 'A chilly harbour penguin hops onto a ferry bench and refuses to leave until someone gifts it a pair of bright yellow mittens.' },
  { id: 'win-07', category: 'winter-holidays', age: 'all', tags: ['new-year', 'time-capsule'], text: 'At 11:45 PM on December 31st, a family opens a tin time capsule buried ten New Years ago and reads their younger wishes aloud.' },
  { id: 'win-08', category: 'winter-holidays', age: 'tweens', tags: ['sledding', 'hill'], text: 'The neighbourhood’s legendary Steep Pine Hill gets a freshly packed moonlight run complete with glowing glow-stick slalom gates.' },
  { id: 'win-09', category: 'winter-holidays', age: 'all', tags: ['cocoa', 'stand'], text: 'Two kids open a free sidewalk hot-cocoa and compliment stand during a freezing blizzard, warming every mail carrier and dog walker.' },
  { id: 'win-10', category: 'winter-holidays', age: 'teens', tags: ['lantern', 'solstice'], text: 'On the Winter Solstice, every student releases a paper sky lantern carrying one kindness they pledge to share in the new year.' },
  { id: 'win-11', category: 'winter-holidays', age: 'all', tags: ['soup', 'blizzard'], text: 'When power flickers across Maple Street, neighbours pool ingredients on a woodstove to simmer the biggest pot of winter soup ever made.' },
  { id: 'win-12', category: 'winter-holidays', age: 'kids', tags: ['snowflake', 'jar'], text: 'A curious child catches an unusually sparkly snowflake in a chilled mason jar and discovers it hums a tiny wind chime.' },
  { id: 'win-13', category: 'winter-holidays', age: 'all', tags: ['skating', 'lake'], text: 'Once the village pond freezes solid and safe, musicians set up string lights on barrels so families can glide beneath the stars.' },
  { id: 'win-14', category: 'winter-holidays', age: 'tweens', tags: ['frost', 'window'], text: 'Morning frost paints intricate maps of imaginary islands onto a bedroom pane—and each morning the map adds a new mountain.' },
  { id: 'win-15', category: 'winter-holidays', age: 'all', tags: ['library', 'fireplace'], text: 'The town library opens its hearth room until midnight for a silent winter read-in with wool blankets and peppermint tea.' },
  { id: 'win-16', category: 'winter-holidays', age: 'kids', tags: ['fort', 'snow'], text: 'Building an ambitious multi-room snow fort turns into an international diplomatic summit when the kid next door brings cinnamon rolls.' },
  { id: 'win-17', category: 'winter-holidays', age: 'all', tags: ['countdown', 'bells'], text: 'Just before the New Year’s countdown, the town’s proud brass bell freezes shut—prompting a creative symphony of pots, pans, and whistles.' },
  { id: 'win-18', category: 'winter-holidays', age: 'teens', tags: ['photo', 'winter'], text: 'Armed with one disposable film camera, cousins document twenty-four small snowy miracles across their grandmother’s sleepy town.' },
  { id: 'win-19', category: 'winter-holidays', age: 'all', tags: ['hedgehog', 'scarf'], text: 'A sleepy garden hedgehog tucked beneath the porch steps receives a miniature knitted door-curtain to keep out January drafts.' },
  { id: 'win-20', category: 'winter-holidays', age: 'all', tags: ['moonlight', 'walk'], text: 'Taking a quiet walk after fresh snowfall makes the whole familiar street feel hushed, silver, and brand new.' },

  // 11. FAMILY (20)
  { id: 'fam-01', category: 'family', age: 'all', tags: ['grandpa', 'workshop'], text: 'Grandpa teaches his granddaughter how to carve a wooden spinning top using scraps from the very oak tree her mom used to climb.' },
  { id: 'fam-02', category: 'family', age: 'kids', tags: ['kitchen', 'pancakes'], text: 'Every Sunday morning, Dad hosts "Mystery Waffle Hour," where each family member secretly picks one surprise topping for everyone else.' },
  { id: 'fam-03', category: 'family', age: 'all', tags: ['album', 'stories'], text: 'Flipping through a dusty photo album prompts three aunts to finally confess the truth behind the famous 1998 camping raccoon incident.' },
  { id: 'fam-04', category: 'family', age: 'tweens', tags: ['siblings', 'bunkbed'], text: 'Two siblings who usually argue over everything team up secretly to build a surprise anniversary breakfast-in-bed tray for their parents.' },
  { id: 'fam-05', category: 'family', age: 'all', tags: ['roadtrip', 'singalong'], text: 'With a flat tyre delaying dinner by two hours, a stranded family turns the car trunk into a picnic table and sings old showtunes.' },
  { id: 'fam-06', category: 'family', age: 'kids', tags: ['pillow', 'campout'], text: 'When heavy rain cancels backyard camping, Mom strings fairy lights over the dining table and declares the living room Bear Canyon.' },
  { id: 'fam-07', category: 'family', age: 'all', tags: ['recipe', 'dumplings'], text: 'Learning to fold Grandma’s paper-thin dumplings turns into a flour-dusted comedy—until the lopsided ones taste the absolute best.' },
  { id: 'fam-08', category: 'family', age: 'teens', tags: ['attic', 'trunk'], text: 'Cleaning out the attic uncovers Dad’s old high-school garage band cassette—and the kids demand a living-room reunion concert.' },
  { id: 'fam-09', category: 'family', age: 'all', tags: ['garden', 'sunflower'], text: 'Every cousin plants one sunflower seed in April, promising to gather again in August to measure whose bloom touched the porch eaves.' },
  { id: 'fam-10', category: 'family', age: 'kids', tags: ['tooth', 'note'], text: 'A clever younger brother writes a polite contract to the Tooth Fairy asking if she accepts slightly chipped baby teeth with interest.' },
  { id: 'fam-11', category: 'family', age: 'all', tags: ['boardgame', 'storm'], text: 'A family board-game marathon stretches across three rainy days, complete with dramatic commentary from the family beagle.' },
  { id: 'fam-12', category: 'family', age: 'tweens', tags: ['bike', 'lessons'], text: 'An older sister patiently runs alongside her nervous little brother down the grassy park slope until he suddenly pedals solo.' },
  { id: 'fam-13', category: 'family', age: 'all', tags: ['postcards', 'travel'], text: 'A travelling aunt sends weekly puzzle postcards from every train station she visits, letting the nieces map her route on the fridge.' },
  { id: 'fam-14', category: 'family', age: 'teens', tags: ['driving', 'parking'], text: 'Dad’s deeply philosophical parallel-parking lesson in an empty grocery lot becomes an unexpected heart-to-heart about growing up.' },
  { id: 'fam-15', category: 'family', age: 'all', tags: ['kite', 'beach'], text: 'Three generations tangle—and cheerfully untangle—a giant rainbow kite string along a breezy autumn shoreline.' },
  { id: 'fam-16', category: 'family', age: 'kids', tags: ['fort', 'shadow'], text: 'Before bedtime, Grandpa’s giant hands cast friendly rabbits and dinosaurs onto the nursery wall, inventing stories on the fly.' },
  { id: 'fam-17', category: 'family', age: 'all', tags: ['tree', 'markings'], text: 'Before painting over the kitchen doorframe, a family traces all twenty years of pencil height marks onto a keepsake cedar board.' },
  { id: 'fam-18', category: 'family', age: 'tweens', tags: ['cooking', 'swap'], text: 'Parents and kids swap household roles for one chaotic Saturday—leaving the ten-year-olds in charge of the grocery budget.' },
  { id: 'fam-19', category: 'family', age: 'all', tags: ['radio', 'reunion'], text: 'At a crowded family reunion, the quietest great-uncle pulls out a pocket harmonica and suddenly gets all ages dancing on the porch.' },
  { id: 'fam-20', category: 'family', age: 'all', tags: ['yarn', 'circle'], text: 'Every Friday night, a family spins a shared oral story around the sofa, passing a wooden spoon as the official storyteller’s microphone.' },

  // 12. FRIENDSHIP (20)
  { id: 'frd-01', category: 'friendship', age: 'all', tags: ['clubhouse', 'handshake'], text: 'Two best friends spend an entire afternoon inventing an absurdly complicated seventeen-step secret handshake—then immediately forget step nine.' },
  { id: 'frd-02', category: 'friendship', age: 'tweens', tags: ['bicycle', 'summer'], text: 'Determined to taste every flavour at the seaside ice-cream stand, two pals launch a lawn-mowing and dog-walking partnership.' },
  { id: 'frd-03', category: 'friendship', age: 'kids', tags: ['umbrella', 'puddle'], text: 'When a brand-new student forgets her raincoat on day one, two classmates share a bright yellow umbrella large enough for three.' },
  { id: 'frd-04', category: 'friendship', age: 'all', tags: ['letters', 'penpal'], text: 'After one friend moves to another time zone, they keep a shared notebook travelling back and forth by post filled with doodles and jokes.' },
  { id: 'frd-05', category: 'friendship', age: 'teens', tags: ['science', 'partner'], text: 'Paired randomly for a semester project, the class daydreamer and the hyper-organised note-taker build an unexpectedly brilliant solar oven.' },
  { id: 'frd-06', category: 'friendship', age: 'all', tags: ['camp', 'lantern'], text: 'At midnight in a creaky summer cabin, three friends whisper nervous ghost stories that dissolve into unstoppable giggles.' },
  { id: 'frd-07', category: 'friendship', age: 'kids', tags: ['wagon', 'lemonade'], text: 'Rain threatens to wash out their lemonade stand, so two resourceful pals wheel the whole setup onto the covered porch as "Rainy-Day Cocoa."' },
  { id: 'frd-08', category: 'friendship', age: 'tweens', tags: ['skateboard', 'confidence'], text: 'To help a nervous friend land her very first ollie, the whole skate crew pads the grassy edge and cheers every wobble.' },
  { id: 'frd-09', category: 'friendship', age: 'all', tags: ['bake', 'birthday'], text: 'When a friend catches the flu on her birthday, her pals set up a window-side talent show outside on the snowy front lawn.' },
  { id: 'frd-10', category: 'friendship', age: 'teens', tags: ['music', 'garage'], text: 'A garage band with zero amps borrows acoustic guitars, wooden spoons, and cardboard boxes to keep rehearsal alive during a blackout.' },
  { id: 'frd-11', category: 'friendship', age: 'all', tags: ['lost', 'dog'], text: 'Four neighbourhood kids form an instant bicycle search-and-rescue brigade when Mr. Finch’s elderly dachshund wanders off.' },
  { id: 'frd-12', category: 'friendship', age: 'kids', tags: ['chalk', 'sidewalk'], text: 'Two pals draw an entire chalk village across the driveway—complete with a pretend bakery that accepts dandelion petals as coins.' },
  { id: 'frd-13', category: 'friendship', age: 'tweens', tags: ['walkie-talkie', 'night'], text: 'Living across the alley, two friends flash bedside torch codes and crackle secret jokes over walkie-talkies until lights-out.' },
  { id: 'frd-14', category: 'friendship', age: 'all', tags: ['bookclub', 'library'], text: 'Three wildly different classmates start a secret lunchroom book club where the only rule is bringing snacks that match the story.' },
  { id: 'frd-15', category: 'friendship', age: 'teens', tags: ['film', 'camera'], text: 'Armed with a smartphone and bedsheet capes, four friends spend Saturday filming an epic low-budget space opera in the woods.' },
  { id: 'frd-16', category: 'friendship', age: 'all', tags: ['garden', 'bench'], text: 'An unexpected friendship blooms between an energetic eight-year-old and a retired botanist who share the sunny park bench every afternoon.' },
  { id: 'frd-17', category: 'friendship', age: 'kids', tags: ['puzzle', 'missing'], text: 'When the final piece of a 500-piece puzzle goes missing, two friends hand-paint a miniature cardboard replacement together.' },
  { id: 'frd-18', category: 'friendship', age: 'tweens', tags: ['talent', 'stage'], text: 'Spotting her best friend freeze on stage, a loyal pal leaps up from the front row and turns the solo act into a joyful duet.' },
  { id: 'frd-19', category: 'friendship', age: 'all', tags: ['snowday', 'tea'], text: 'After three hours of building snowmen, two friends defrost inside with mismatched oversized wool socks and buttered toast.' },
  { id: 'frd-20', category: 'friendship', age: 'teens', tags: ['graduation', 'capsule'], text: 'Before parting for different cities, five childhood pals carve their promises onto river stones and skip them across the calm bay.' },

  // 13. MAGICAL REALISM (20)
  { id: 'mag-01', category: 'magical-realism', age: 'all', tags: ['village', 'truth'], text: 'In a quiet mountainside village where nobody can tell a lie without sprouting tiny daisies on their shoes, a wedding planner struggles.' },
  { id: 'mag-02', category: 'magical-realism', age: 'all', tags: ['bakery', 'mood'], text: 'The corner bakery’s croissants subtly taste like whatever season you miss most—autumn rain, sunlit peaches, or December hearthsmoke.' },
  { id: 'mag-03', category: 'magical-realism', age: 'tweens', tags: ['umbrella', 'rain'], text: 'Whenever Clara opens her grandfather’s navy umbrella, raindrops sound like soft harp notes spelling out comforting advice.' },
  { id: 'mag-04', category: 'magical-realism', age: 'all', tags: ['clock', 'backward'], text: 'A dusty wall clock in the post office runs politely backward whenever someone rushes in stressed, gifting them five extra calm minutes.' },
  { id: 'mag-05', category: 'magical-realism', age: 'teens', tags: ['laundromat', 'memories'], text: 'At a late-night neighbourhood laundromat, lost socks occasionally return folded with tiny handwritten notes from forgotten childhood afternoons.' },
  { id: 'mag-06', category: 'magical-realism', age: 'all', tags: ['violin', 'plants'], text: 'Whenever an apartment tenant practises scales on her balcony violin, every potted fern on the street leans two inches closer to listen.' },
  { id: 'mag-07', category: 'magical-realism', age: 'kids', tags: ['shadow', 'dance'], text: 'On sunny Tuesday afternoons, Milo’s shadow politely tips its invisible hat and dances along the brick wall while he ties his shoes.' },
  { id: 'mag-08', category: 'magical-realism', age: 'all', tags: ['teapot', 'courage'], text: 'An ordinary chipped ceramic kettle brews tea whose steam forms tiny comforting scenes of home whenever travellers feel homesick.' },
  { id: 'mag-09', category: 'magical-realism', age: 'teens', tags: ['bus', 'fog'], text: 'Once a month, the late-night 44B city bus detours through an unmapped cherry-blossom avenue that always drops passengers near someone they needed.' },
  { id: 'mag-10', category: 'magical-realism', age: 'all', tags: ['postcard', 'wind'], text: 'Forgotten thank-you notes left unmailed on kitchen counters gently catch afternoon breezes and flutter straight to the people who earned them.' },
  { id: 'mag-11', category: 'magical-realism', age: 'tweens', tags: ['butterfly', 'library'], text: 'Opening a really well-loved library book releases a faint golden paper butterfly that perches on your shoulder until the chapter ends.' },
  { id: 'mag-12', category: 'magical-realism', age: 'all', tags: ['cobbler', 'shoes'], text: 'A quiet shoemaker repairs worn heels so carefully that whoever wears them home finds themselves walking toward kinder choices.' },
  { id: 'mag-13', category: 'magical-realism', age: 'teens', tags: ['camera', 'tomorrow'], text: 'An old Polaroid camera develops photographs showing not what just happened, but how warmly the people in frame will smile next year.' },
  { id: 'mag-14', category: 'magical-realism', age: 'all', tags: ['snow', 'silence'], text: 'In a bustling city square, one quiet park bench sits inside a gentle bubble of snowfall silence where you can always hear your own heart.' },
  { id: 'mag-15', category: 'magical-realism', age: 'kids', tags: ['pocket', 'star'], text: 'Whenever a kind deed happens on Elm Street, a warm glowing marble quietly appears inside someone’s coat pocket.' },
  { id: 'mag-16', category: 'magical-realism', age: 'all', tags: ['garden', 'music'], text: 'A retired cello teacher plants glass wind chimes beside her tomatoes, and by August the vines hum gentle chords whenever breeze passes.' },
  { id: 'mag-17', category: 'magical-realism', age: 'teens', tags: ['mirror', 'kitchen'], text: 'The antique hallway mirror reflects each family member alongside the favourite childhood toy they thought they had outgrown.' },
  { id: 'mag-18', category: 'magical-realism', age: 'all', tags: ['letterbox', 'birds'], text: 'A bright red neighbourhood mailbox chirps cheerfully like a wren whenever a long-awaited handwritten letter drops inside.' },
  { id: 'mag-19', category: 'magical-realism', age: 'tweens', tags: ['staircase', 'attic'], text: 'On rainy afternoons, the narrow attic staircase gently adds a thirteenth step leading to whatever sunny memory you most want to revisit.' },
  { id: 'mag-20', category: 'magical-realism', age: 'all', tags: ['soup', 'laughter'], text: 'Grandma’s cast-iron soup pot simmers warmer and richer whenever stories and laughter echo across the kitchen table.' }
];
window.COZY_DATA.PROMPTS.push(
  // 14. TIME TRAVEL (20)
  { id: 'tim-01', category: 'time-travel', age: 'all', tags: ['watch', 'bakery'], text: 'Every time Grandpa winds his brass pocket watch counterclockwise, the kitchen rewinds twenty minutes—giving him another shot at rescuing burnt cookies.' },
  { id: 'tim-02', category: 'time-travel', age: 'tweens', tags: ['library', 'door'], text: 'Step through the library’s third study booth on a rainy afternoon and you emerge into the exact same reading room in 1924.' },
  { id: 'tim-03', category: 'time-travel', age: 'teens', tags: ['letter', 'future'], text: 'A teenager finds an envelope addressed in her own handwriting stamped fifty years in the future, asking for help finding a lost heirloom.' },
  { id: 'tim-04', category: 'time-travel', age: 'all', tags: ['phone', 'booth'], text: 'An out-of-order red telephone box on Elm Street accidentally connects callers to their own grandparents at age twelve.' },
  { id: 'tim-05', category: 'time-travel', age: 'kids', tags: ['dinosaur', 'sandwich'], text: 'A time-travelling science teacher drops his peanut-butter sandwich in the Jurassic era and has to retrieve it before prehistoric squirrels notice.' },
  { id: 'tim-06', category: 'time-travel', age: 'tweens', tags: ['train', 'holiday'], text: 'Boarding the wrong platform on Christmas Eve sends two cousins aboard a gleaming steam locomotive visiting every family holiday since 1900.' },
  { id: 'tim-07', category: 'time-travel', age: 'teens', tags: ['paradox', 'concert'], text: 'To stop a temporal ripple from erasing their town’s founder’s statue, two friends travel back to make sure a nervous fiddler reaches the 1888 dance.' },
  { id: 'tim-08', category: 'time-travel', age: 'all', tags: ['camera', 'museum'], text: 'A vintage folding camera doesn’t capture who stands in front of it today—it photographs whoever stood on that exact spot a century earlier.' },
  { id: 'tim-09', category: 'time-travel', age: 'tweens', tags: ['hourglass', 'homework'], text: 'An hourglass from an antique shop pauses midnight for one extra hour so a procrastinating student can finish an art project—with unexpected visitors.' },
  { id: 'tim-10', category: 'time-travel', age: 'teens', tags: ['radio', 'signal'], text: 'Tuning an attic shortwave radio during a winter thunderstorm lets two teenagers chat live across a forty-year gap.' },
  { id: 'tim-11', category: 'time-travel', age: 'all', tags: ['calendar', 'monday'], text: 'Someone tears the wrong page off a magical wall calendar, trapping the town in an endlessly sunny Saturday until everyone finishes their chores.' },
  { id: 'tim-12', category: 'time-travel', age: 'kids', tags: ['sled', 'century'], text: 'Sledding down Frosty Hill at full speed launches a boy straight through a snowy drift into his great-grandfather’s 1935 snow-fort battle.' },
  { id: 'tim-13', category: 'time-travel', age: 'teens', tags: ['notebook', 'museum'], text: 'A historian discovers her handwritten museum margins are quietly being answered in Victorian fountain-pen ink by the original 1892 curator.' },
  { id: 'tim-14', category: 'time-travel', age: 'all', tags: ['tree', 'acorn'], text: 'Planting a shimmering silver acorn lets a family watch the oak grow—and rewind through decades of picnics beneath its branches.' },
  { id: 'tim-15', category: 'time-travel', age: 'tweens', tags: ['elevator', 'department-store'], text: 'Pressing "B3" in a grand holiday department store sends shoppers gliding down to the cheerful 1955 toy floor.' },
  { id: 'tim-16', category: 'time-travel', age: 'teens', tags: ['recipe', 'pie'], text: 'A culinary student travels back to 1912 just long enough to taste—and memorise—the lost secret spice in her great-aunt’s prize apple pie.' },
  { id: 'tim-17', category: 'time-travel', age: 'all', tags: ['compass', 'future'], text: 'A clumsy apprentice from the year 2340 crash-lands her hover-scooter in a snowy suburban driveway and begs for peppermint tea and duct tape.' },
  { id: 'tim-18', category: 'time-travel', age: 'tweens', tags: ['clocktower', 'gears'], text: 'Adjusting one brass gear inside the village clocktower accidentally swaps Tuesday’s weather with July’s sunshine.' },
  { id: 'tim-19', category: 'time-travel', age: 'teens', tags: ['diary', 'ink'], text: 'Every morning, a boy wakes up with one extra postcard tucked in his backpack from a historical festival he helped save the night before.' },
  { id: 'tim-20', category: 'time-travel', age: 'all', tags: ['snowglobe', 'new-year'], text: 'Shaking a golden New Year snow globe lets an elderly couple revisit the exact midnight dance where they first held hands.' },

  // 15. SPACE EXPLORATION (20)
  { id: 'spa-01', category: 'space-exploration', age: 'all', tags: ['spaceship', 'tea'], text: 'A malfunctioning family cargo spaceship refuses to jump to lightspeed until the crew finishes brewing proper cardamom tea in zero gravity.' },
  { id: 'spa-02', category: 'space-exploration', age: 'kids', tags: ['moon', 'cheese'], text: 'Landing on a glowing pastel moon, two junior astronauts discover crater pools bubbling with harmless iridescent blueberry soda.' },
  { id: 'spa-03', category: 'space-exploration', age: 'tweens', tags: ['comet', 'mail'], text: 'A tiny comet-skimming postal cutter races icy meteor showers to deliver holiday parcels to the lonely outer Saturn observatory.' },
  { id: 'spa-04', category: 'space-exploration', age: 'all', tags: ['planet', 'gardens'], text: 'On a newly charted emerald planet, flowers chime like glass bells whenever explorers speak kindly to one another.' },
  { id: 'spa-05', category: 'space-exploration', age: 'teens', tags: ['station', 'nebula'], text: 'Two teen mechanics aboard a rotating orbital lighthouse must repair a solar sail while drifting past a breathtaking rose-gold nebula.' },
  { id: 'spa-06', category: 'space-exploration', age: 'kids', tags: ['rover', 'puppy'], text: 'A lonely Mars rover adopts a round pebble it mistakes for a pet rock and builds a tiny dust ramp so it can enjoy the sunset.' },
  { id: 'spa-07', category: 'space-exploration', age: 'all', tags: ['alien', 'picnic'], text: 'First contact with gentle star-faring travellers turns into an enthusiastic intergalactic potluck where everyone compares favourite snacks.' },
  { id: 'spa-08', category: 'space-exploration', age: 'tweens', tags: ['asteroid', 'library'], text: 'Hollowed inside a drifting crystal asteroid sits an ancient interstellar library stocked with star charts written as lullabies.' },
  { id: 'spa-09', category: 'space-exploration', age: 'teens', tags: ['telescope', 'whale'], text: 'Deep-space explorers follow shimmering magnetic currents to witness majestic translucent space-whales migrating between twin suns.' },
  { id: 'spa-10', category: 'space-exploration', age: 'all', tags: ['colony', 'winter'], text: 'Children born on a warm dome colony on Titan build an indoor skating rink and invite curious visiting diplomats to lace up.' },
  { id: 'spa-11', category: 'space-exploration', age: 'kids', tags: ['rocket', 'cat'], text: 'A fluffy tabby cat sneaks aboard a kid’s cardboard-and-stardust backyard rocket that unexpectedly blasts off toward the Crescent Moon.' },
  { id: 'spa-12', category: 'space-exploration', age: 'tweens', tags: ['beacon', 'nebula'], text: 'Following a rhythmic pulse from an uncharted moon, a junior science crew rescues a stranded robotic probe from 1979.' },
  { id: 'spa-13', category: 'space-exploration', age: 'all', tags: ['bakery', 'orbit'], text: 'The Cosy Nebula Diner—parked at Asteroid Milepost 42—serves zero-gravity cinnamon buns to weary cargo pilots every holiday.' },
  { id: 'spa-14', category: 'space-exploration', age: 'teens', tags: ['rings', 'saturn'], text: 'Piloting a nimble ice-skimmer through Saturn’s glittering rings, a young navigator searches for a shimmering lost time capsule.' },
  { id: 'spa-15', category: 'space-exploration', age: 'all', tags: ['eclipse', 'observatory'], text: 'Aboard a quiet lunar south-pole greenhouse, botanists watch Earthrise turn sapphire while misting glowing moon-ferns.' },
  { id: 'spa-16', category: 'space-exploration', age: 'tweens', tags: ['translator', 'stars'], text: 'Every constellation on a distant planet’s sky actually shifts slowly to draw comic strips for curious young astronomers below.' },
  { id: 'spa-17', category: 'space-exploration', age: 'teens', tags: ['fuel', 'starlight'], text: 'With solar reserves dropping, a resourceful captain steers her sailboat-winged cruiser onto a passing comet’s sparkling tail.' },
  { id: 'spa-18', category: 'space-exploration', age: 'all', tags: ['christmas', 'orbit'], text: 'Astronauts aboard an international orbital station string LED stars across the cupola window and wave down at snowy Earth.' },
  { id: 'spa-19', category: 'space-exploration', age: 'kids', tags: ['boots', 'bounce'], text: 'Testing moon-bounce boots in low gravity turns a routine crater-mapping walk into an Olympic-level pogo adventure.' },
  { id: 'spa-20', category: 'space-exploration', age: 'all', tags: ['music', 'voyager'], text: 'Millions of miles from home, friendly octopus-like star musicians learn to play Beethoven and jazz from an old golden record.' },

  // 16. DETECTIVE STORIES (20)
  { id: 'det-01', category: 'detective', age: 'all', tags: ['slippers', 'notebook'], text: 'A retired inspector who refuses to take off his plaid bedroom slippers solves neighbourhood capers purely from his sunlit porch swing.' },
  { id: 'det-02', category: 'detective', age: 'tweens', tags: ['trophy', 'school'], text: 'When the town spelling-bee silver cup vanishes an hour before finals, two young sleuths dust the trophy case with cocoa powder.' },
  { id: 'det-03', category: 'detective', age: 'all', tags: ['pie', 'bakery'], text: 'Every Thursday, one freshly baked blueberry pie disappears from Madame Rose’s windowsill—leaving behind three neat feather clues.' },
  { id: 'det-04', category: 'detective', age: 'teens', tags: ['museum', 'watch'], text: 'An antique pocket watch vanishes from a locked glass exhibit without tripping a single laser sensor—unless the thief never walked out the door.' },
  { id: 'det-05', category: 'detective', age: 'kids', tags: ['dog', 'magnifier'], text: 'Detective Barnaby and his sniff-happy corgi follow a trail of shiny red buttons from the coat closet to the backyard hedge.' },
  { id: 'det-06', category: 'detective', age: 'all', tags: ['train', 'case'], text: 'Aboard a snowbound sleeper car, a mystery novelist teams up with the tea steward to find a passenger’s missing sheet-music briefcase.' },
  { id: 'det-07', category: 'detective', age: 'tweens', tags: ['library', 'cipher'], text: 'An anonymous donor hides clues inside five library call numbers, challenging junior detectives to unlock the town’s founder’s time vault.' },
  { id: 'det-08', category: 'detective', age: 'teens', tags: ['alibi', 'clock'], text: 'Three suspects all swear they saw the clocktower chime five at 4:50 PM—and that tiny contradiction cracks the whole mystery wide open.' },
  { id: 'det-09', category: 'detective', age: 'all', tags: ['garden', 'gnomes'], text: 'Every plaster garden gnome on Birch Avenue gets mysteriously rearranged overnight into dramatic chess formations.' },
  { id: 'det-10', category: 'detective', age: 'tweens', tags: ['theatre', 'prop'], text: 'Before opening night of the holiday pageant, the golden prop crown disappears—leaving six stage-crew suspects with sparkling hands.' },
  { id: 'det-11', category: 'detective', age: 'all', tags: ['postman', 'stamp'], text: 'A sharp-eyed stamp collector notices a rare misprinted snowflake stamp on an anonymous kindness letter and traces it across four blocks.' },
  { id: 'det-12', category: 'detective', age: 'teens', tags: ['hotel', 'key'], text: 'Inside a grand mountain lodge during a blizzard, the vintage master key goes missing right after the concierge’s retirement toast.' },
  { id: 'det-13', category: 'detective', age: 'kids', tags: ['cookie', 'jar'], text: 'With chocolate smudges on the dog’s nose, the cat’s tail, and dad’s sleeve, a young detective cross-examines the whole kitchen.' },
  { id: 'det-14', category: 'detective', age: 'all', tags: ['umbrella', 'café'], text: 'After a rainy rush at Cornerstone Café, three customers walk away with identical black umbrellas—one of which holds a secret map.' },
  { id: 'det-15', category: 'detective', age: 'tweens', tags: ['snow', 'sled'], text: 'Measuring sled-runner tracks in fresh powder lets two observant cousins prove who secretly cleared Mrs. Alvarez’s snowy driveway.' },
  { id: 'det-16', category: 'detective', age: 'teens', tags: ['auction', 'painting'], text: 'At a charity winter auction, someone slips an unsigned masterpiece onto the easel—and the detective tries to thank the shy painter.' },
  { id: 'det-17', category: 'detective', age: 'all', tags: ['parrot', 'witness'], text: 'The only witness to the missing heirloom necklace is a dramatic cockatoo who repeats clues only when fed sunflower seeds.' },
  { id: 'det-18', category: 'detective', age: 'tweens', tags: ['cipher', 'chalk'], text: 'Hopscotch chalk squares drawn outside the town hall turn out to be a clever substitution code left by a retiring riddle master.' },
  { id: 'det-19', category: 'detective', age: 'all', tags: ['ring', 'ice'], text: 'When a family heirloom ring slips off during snowball-fight setup, two sleuths recreate every throw trajectory to pinpoint the snowdrift.' },
  { id: 'det-20', category: 'detective', age: 'teens', tags: ['archive', 'ledger'], text: 'Auditing a dusty 1930s town ledger reveals a forgotten charitable trust meant to fund winter coats for every child in the valley.' },

  // 17. SUPERHEROES (20)
  { id: 'sup-01', category: 'superheroes', age: 'all', tags: ['cape', 'laundry'], text: 'A neighbourhood superhero whose only power is folding laundry at supersonic speed discovers a clever way to stop a runaway parade balloon.' },
  { id: 'sup-02', category: 'superheroes', age: 'kids', tags: ['sidekick', 'dog'], text: 'When Captain Comet catches the winter sniffles, his loyal terrier dons a miniature satin cape to handle cat-in-tree rescues.' },
  { id: 'sup-03', category: 'superheroes', age: 'tweens', tags: ['power', 'glitter'], text: 'A twelve-year-old discovers she can turn invisible—except she still leaves faint sparkling peppermint footprints wherever she tiptoes.' },
  { id: 'sup-04', category: 'superheroes', age: 'all', tags: ['grandma', 'knitting'], text: 'Retired superheroine "Lady Stitch" secretly knits indestructible winter scarves whenever dark storm clouds threaten her grandkids’ bus route.' },
  { id: 'sup-05', category: 'superheroes', age: 'teens', tags: ['sound', 'music'], text: 'A teen who can bend sound waves into glowing shields teams up with a clumsy speedster to catch a rooftop drone thief.' },
  { id: 'sup-06', category: 'superheroes', age: 'kids', tags: ['mask', 'kindness'], text: 'Every time a shy third-grader does a secret kind deed, her homemade cardboard badge actually glows with real super-strength.' },
  { id: 'sup-07', category: 'superheroes', age: 'all', tags: ['villain', 'bakery'], text: 'A famously grumpy super-villain who insists on stealing only sourdough starters gets challenged to a friendly citywide bake-off.' },
  { id: 'sup-08', category: 'superheroes', age: 'tweens', tags: ['plants', 'city'], text: 'A boy who can coax seedlings into giant sturdy vines overnight turns an abandoned downtown lot into a heroic emergency bridge.' },
  { id: 'sup-09', category: 'superheroes', age: 'teens', tags: ['identity', 'school'], text: 'Two best friends accidentally realise they are each other’s masked rooftop partners while reaching for the exact same band-aid box.' },
  { id: 'sup-10', category: 'superheroes', age: 'all', tags: ['gravity', 'rescue'], text: 'A nervous rookie hero who can only float three feet off the ground learns that gentle levitation is perfect for catching falling skaters.' },
  { id: 'sup-11', category: 'superheroes', age: 'kids', tags: ['bubbles', 'shield'], text: 'Using soap bubbles that bounce like trampolines, "Captain Suds" rescues three runaway shopping carts rolling down Oak Hill.' },
  { id: 'sup-12', category: 'superheroes', age: 'tweens', tags: ['gadget', 'wrench'], text: 'Without any superpowers of her own, a brilliant thirteen-year-old builds magnetic rollerblades to keep up with her flying big brother.' },
  { id: 'sup-13', category: 'superheroes', age: 'all', tags: ['holiday', 'signal'], text: 'When the snowstorm knocks out city traffic lights, five retired capes reunite for one festive night of lantern-guided rescue duty.' },
  { id: 'sup-14', category: 'superheroes', age: 'teens', tags: ['shadows', 'light'], text: 'A hero who weaves solid stepping-stones from streetlamp beams must guide commuters safely across a flooded subway plaza.' },
  { id: 'sup-15', category: 'superheroes', age: 'all', tags: ['animal', 'translator'], text: 'Able to summon helpful squirrels and sparrows with a soft whistle, "Park Ranger Nova" foils an illegal midnight tree-cutting crew.' },
  { id: 'sup-16', category: 'superheroes', age: 'kids', tags: ['pillow', 'nap'], text: 'Whenever "Captain Naptime" yawns, overly excited toddlers and panicked puppies alike fall peacefully asleep within seconds.' },
  { id: 'sup-17', category: 'superheroes', age: 'tweens', tags: ['magnet', 'brace'], text: 'Struck by a harmless lab static zap, a teen’s braces gain magnetic powers just in time to catch a falling steel girder.' },
  { id: 'sup-18', category: 'superheroes', age: 'all', tags: ['ice', 'bridge'], text: 'Using gentle frost breath, "Snowflake Kid" builds safe sled ramps and rescues stranded motorists during an icy mountain jam.' },
  { id: 'sup-19', category: 'superheroes', age: 'teens', tags: ['time', 'pause'], text: 'Able to freeze time for only ten seconds per hour, a quiet hero uses every precious pause to prevent small everyday tragedies.' },
  { id: 'sup-20', category: 'superheroes', age: 'all', tags: ['headquarters', 'treehouse'], text: 'Inside a solar-powered backyard treehouse headquarters, four young cousins design capes, checklists, and neighbourhood rescue missions.' },

  // 18. FAIRY TALES (20)
  { id: 'fai-01', category: 'fairy-tales', age: 'all', tags: ['baker', 'crown'], text: 'Once upon a snowy kingdom, a humble apprentice baker wins the royal crown not by slaying a monster, but by baking bread that heals grumpy moods.' },
  { id: 'fai-02', category: 'fairy-tales', age: 'kids', tags: ['frog', 'scarf'], text: 'A polite pond frog wearing a tiny velvet crown asks a passing woodcutter for help finding his missing lily-pad spectacles.' },
  { id: 'fai-03', category: 'fairy-tales', age: 'all', tags: ['princess', 'tools'], text: 'Instead of waiting in a tall ivory tower, the princess builds a gliding kite from silk curtains and flies down to open an engineering school.' },
  { id: 'fai-04', category: 'fairy-tales', age: 'tweens', tags: ['giant', 'tea'], text: 'A misunderstood mountain giant tiptoes carefully around valley cottages because all he truly wants is a teacup large enough for his thumb.' },
  { id: 'fai-05', category: 'fairy-tales', age: 'all', tags: ['cobbler', 'stars'], text: 'An elderly shoemaker stitches fallen starlight into the soles of winter boots, allowing weary travellers to walk lightly over deep snow.' },
  { id: 'fai-06', category: 'fairy-tales', age: 'kids', tags: ['goose', 'gold'], text: 'A clever golden goose tired of laying shiny metal eggs decides to hatch a flock of rainbow-feathered goslings instead.' },
  { id: 'fai-07', category: 'fairy-tales', age: 'all', tags: ['mirror', 'truth'], text: 'The queen’s enchanted mirror refuses to pick who is fairest, cheerfully insisting that the village’s kindest librarian wins every Tuesday.' },
  { id: 'fai-08', category: 'fairy-tales', age: 'tweens', tags: ['forest', 'berries'], text: 'Whoever shares their last crust of bread with a woodland hedgehog finds their lantern burning warm and bright until dawn.' },
  { id: 'fai-09', category: 'fairy-tales', age: 'all', tags: ['spindle', 'yarn'], text: 'A spinning wheel that spins moonbeams into silvery sweaters keeps an entire mountain kingdom snug through a hundred-year winter.' },
  { id: 'fai-10', category: 'fairy-tales', age: 'kids', tags: ['beanstalk', 'garden'], text: 'Climbing a peppermint-scented beanstalk leads two curious siblings to a sky-cloud greenhouse tended by friendly laughing turtles.' },
  { id: 'fai-11', category: 'fairy-tales', age: 'all', tags: ['clock', 'cinderella'], text: 'On the night of the royal winter ball, Cinderella wears warm fuzzy boots beneath her gown and convinces the court to abolish glass slippers.' },
  { id: 'fai-12', category: 'fairy-tales', age: 'tweens', tags: ['riddle', 'bridge'], text: 'A cheerful bridge troll refuses gold tolls, asking travellers instead to tell him one new joke or teach him a tongue-twister.' },
  { id: 'fai-13', category: 'fairy-tales', age: 'all', tags: ['flute', 'river'], text: 'A shepherdess’s carved willow flute calms rushing spring floods, reminding the river spirits to flow gently past village mills.' },
  { id: 'fai-14', category: 'fairy-tales', age: 'kids', tags: ['cottage', 'gingerbread'], text: 'A gingerbread cottage in the deep woods belongs to a jolly gnome who invites lost hikers inside for hot soup and dry socks.' },
  { id: 'fai-15', category: 'fairy-tales', age: 'all', tags: ['wish', 'well'], text: 'When three sisters drop copper pennies into an ancient mossy well, the water grants them each a talent they didn’t know they needed.' },
  { id: 'fai-16', category: 'fairy-tales', age: 'tweens', tags: ['dragon', 'library'], text: 'Guarding not gold coins but rare picture books, an ancient sapphire dragon lets brave children borrow stories if they promise to read aloud.' },
  { id: 'fai-17', category: 'fairy-tales', age: 'all', tags: ['lantern', 'king'], text: 'A forgetful king misplaces his royal seal right before the solstice feast and must rely on his smallest kitchen page to retrace his footsteps.' },
  { id: 'fai-18', category: 'fairy-tales', age: 'kids', tags: ['elf', 'tailor'], text: 'While the tailor sleeps, three thimble-sized elves hem every torn coat in town with glowing silver thread.' },
  { id: 'fai-19', category: 'fairy-tales', age: 'all', tags: ['swan', 'lake'], text: 'Seven enchanted swans regain their human voices for one winter evening each year to sing carols beside the village fountain.' },
  { id: 'fai-20', category: 'fairy-tales', age: 'all', tags: ['seed', 'crown'], text: 'To choose the wisest ruler, the old monarch hands every citizen an empty flowerpot—rewarding the one child brave enough to bring back honesty.' },

  // 19. HISTORICAL FICTION (20)
  { id: 'his-01', category: 'historical-fiction', age: 'all', tags: ['lighthouse', '1890'], text: 'In winter 1894, a twelve-year-old lighthouse keeper’s daughter keeps the brass whale-oil lamp turning through a fierce Atlantic gale.' },
  { id: 'his-02', category: 'historical-fiction', age: 'tweens', tags: ['telegraph', 'train'], text: 'A young telegraph apprentice taps an urgent rhythmic warning down the frosty 1908 railway line to halt an express train before a washed-out bridge.' },
  { id: 'his-03', category: 'historical-fiction', age: 'all', tags: ['clockshop', '1920'], text: 'In a bustling 1920s cobblestone square, a boy delivers repaired pocket watches by bicycle before the evening streetlamp lighter makes his rounds.' },
  { id: 'his-04', category: 'historical-fiction', age: 'teens', tags: ['printing', 'newspaper'], text: 'Helping her aunt set lead type in an 1885 print shop, a teen reporter uncovers a forgotten community petition that saves the town park.' },
  { id: 'his-05', category: 'historical-fiction', age: 'all', tags: ['post-office', 'carriage'], text: 'Through knee-deep snow of 1872, a spirited rural mail carrier and her chestnut mare deliver holiday parcels across three mountain passes.' },
  { id: 'his-06', category: 'historical-fiction', age: 'tweens', tags: ['observatory', '1910'], text: 'In 1910, two young cousins climb onto a slate rooftop with brass opera glasses to sketch Halley’s Comet streaking across the night sky.' },
  { id: 'his-07', category: 'historical-fiction', age: 'all', tags: ['bakery', '1940s'], text: 'During a quiet 1940s winter, neighbours pool rationed sugar and apples to bake a joyful communal pie for a returning soldier’s welcome.' },
  { id: 'his-08', category: 'historical-fiction', age: 'teens', tags: ['ship', 'harbour'], text: 'Stowing away a sketchpad aboard a 1902 coastal schooner, an apprentice sailmaker dreams of charting unknown northern coves.' },
  { id: 'his-09', category: 'historical-fiction', age: 'all', tags: ['schoolhouse', 'stove'], text: 'Inside a snowy one-room 1899 schoolhouse warmed by a cast-iron potbelly stove, older pupils teach younger ones through homemade shadow plays.' },
  { id: 'his-10', category: 'historical-fiction', age: 'tweens', tags: ['bicycle', '1896'], text: 'In 1896, a determined girl borrows her uncle’s high-wheeled bicycle frame and learns to ride across cobblestone lanes despite disapproving stares.' },
  { id: 'his-11', category: 'historical-fiction', age: 'all', tags: ['violin', 'ship'], text: 'On a transatlantic steamship crossing in 1913, a young fiddler’s lively folk tunes turn cramped steerage decks into a warm celebration.' },
  { id: 'his-12', category: 'historical-fiction', age: 'teens', tags: ['archive', '1950s'], text: 'Sorting old vinyl pressings in a 1958 radio station basement reveals an unbroadcast holiday concert by a forgotten local jazz trio.' },
  { id: 'his-13', category: 'historical-fiction', age: 'all', tags: ['fair', '1904'], text: 'Wandering the twinkling 1904 World’s Fair midway, two siblings try their very first rolled waffle ice-cream cone in utter amazement.' },
  { id: 'his-14', category: 'historical-fiction', age: 'tweens', tags: ['pigeon', 'message'], text: 'Training homing pigeons in 1919, a village boy sends cheerful coded weather reports across the misty valley to his cousin’s farm.' },
  { id: 'his-15', category: 'historical-fiction', age: 'all', tags: ['quill', '1790'], text: 'In a candlelit 1790s bookbinder’s shop, an apprentice stitches a blank leather journal that will record three generations of family recipes.' },
  { id: 'his-16', category: 'historical-fiction', age: 'teens', tags: ['bridge', '1930s'], text: 'Delivering warm thermoses of soup to ironworkers building a suspension bridge in 1936 gives a teenager a lifelong dream of architecture.' },
  { id: 'his-17', category: 'historical-fiction', age: 'all', tags: ['carousel', '1925'], text: 'When the town’s hand-carved 1925 wooden carousel stalls before summer fair, a young woodcarver’s apprentice repairs the golden brass ring mechanism.' },
  { id: 'his-18', category: 'historical-fiction', age: 'tweens', tags: ['space', '1969'], text: 'In July 1969, an entire neighbourhood crowds onto one living-room rug around a glowing black-and-white TV to watch footprints land on the Moon.' },
  { id: 'his-19', category: 'historical-fiction', age: 'all', tags: ['quilt', '1860s'], text: 'Stitched during long winter evenings of the 1860s, each fabric square in a patchwork quilt preserves the story of a different neighbour’s kindness.' },
  { id: 'his-20', category: 'historical-fiction', age: 'teens', tags: ['train', '1934'], text: 'Travelling across snow-swept prairies aboard a 1934 art-deco dining car, a young sketch artist trades portraits for passengers’ life stories.' },

  // 20. ANIMAL ADVENTURES (20)
  { id: 'ani-01', category: 'animal-adventures', age: 'all', tags: ['cat', 'mystery'], text: 'A sleek tuxedo cat who secretly understands human calendars realises the family forgot Grandma’s birthday and mounts a yarn-and-card rescue.' },
  { id: 'ani-02', category: 'animal-adventures', age: 'kids', tags: ['fox', 'scarf'], text: 'A clever red fox kit borrows a dropped woollen mitten to keep three shivering field mice cosy inside a hollow log.' },
  { id: 'ani-03', category: 'animal-adventures', age: 'all', tags: ['dog', 'train'], text: 'Following the irresistible scent of roasted chestnuts, a friendly golden retriever hops aboard a commuter tram and becomes the crew’s mascot.' },
  { id: 'ani-04', category: 'animal-adventures', age: 'tweens', tags: ['squirrel', 'heist'], text: 'A meticulous grey squirrel discovers the backyard bird-feeder puzzle lock and leads an acrobatic woodland summit to crack the walnut vault.' },
  { id: 'ani-05', category: 'animal-adventures', age: 'kids', tags: ['duck', 'umbrella'], text: 'A tiny yellow duckling convinced she is a royal parade marshal marches straight through town leading a line of confused garden pigeons.' },
  { id: 'ani-06', category: 'animal-adventures', age: 'all', tags: ['owl', 'glasses'], text: 'A nearsighted barn owl accidentally swoops off with the postman’s reading glasses and tries to deliver midnight twigs to the wrong chimneys.' },
  { id: 'ani-07', category: 'animal-adventures', age: 'tweens', tags: ['otter', 'river'], text: 'Two playful river otters discover a shiny lost silver locket among the pebbles and swim upstream to return it to the picnic dock.' },
  { id: 'ani-08', category: 'animal-adventures', age: 'kids', tags: ['hedgehog', 'tea'], text: 'A tidy hedgehog invites a sleepy badger and an excitable robin to an acorn-cap tea party beneath the snowy fern canopy.' },
  { id: 'ani-09', category: 'animal-adventures', age: 'all', tags: ['bear', 'honey'], text: 'Before hibernating, a polite young bear makes sure every beehive in Pine Hollow receives a woven thank-you wreath.' },
  { id: 'ani-10', category: 'animal-adventures', age: 'tweens', tags: ['cat', 'library'], text: 'After closing hours, the library cat patrols the shelves to make sure no mouse chews the fairy-tale bindings—except for one storytelling dormouse.' },
  { id: 'ani-11', category: 'animal-adventures', age: 'kids', tags: ['rabbit', 'sled'], text: 'A trio of adventurous bunnies straps birch-bark skis to their paws for a moonlit slalom race down Cabbage Hill.' },
  { id: 'ani-12', category: 'animal-adventures', age: 'all', tags: ['dog', 'lighthouse'], text: 'Every foggy evening, a loyal Newfoundland dog carries a glowing battery lantern down the pier to greet returning fishing boats.' },
  { id: 'ani-13', category: 'animal-adventures', age: 'tweens', tags: ['crow', 'treasure'], text: 'A shiny-object-loving crow trades sparkly bottle caps at a bedroom windowsill for walnut halves—until one day he drops an antique brass key.' },
  { id: 'ani-14', category: 'animal-adventures', age: 'kids', tags: ['turtle', 'race'], text: 'A slow-and-steady box turtle enters the meadow obstacle dash purely to enjoy the clover snacks stationed at every checkpoint.' },
  { id: 'ani-15', category: 'animal-adventures', age: 'all', tags: ['penguin', 'postal'], text: 'On a windy southern island, an emperor penguin chick adopts a bright red beanie dropped by a passing research boat.' },
  { id: 'ani-16', category: 'animal-adventures', age: 'tweens', tags: ['fox', 'bakery'], text: 'Every night after closing, a quiet baker leaves two warm blueberry scones on the garden wall for a three-legged silver fox.' },
  { id: 'ani-17', category: 'animal-adventures', age: 'kids', tags: ['mouse', 'orchestra'], text: 'Living beneath the concert hall floorboards, a musical mouse forms an orchestra using thimbles, rubber bands, and teacup chimes.' },
  { id: 'ani-18', category: 'animal-adventures', age: 'all', tags: ['horse', 'snow'], text: 'When a winter storm stalls the village delivery van, two sturdy farm draft horses pull the sled full of blankets and soup up the hill.' },
  { id: 'ani-19', category: 'animal-adventures', age: 'tweens', tags: ['dolphin', 'harbour'], text: 'A curious bottlenose dolphin guides a drifting sailboat safely clear of shallow sandbars while leaping playfully beside the bow.' },
  { id: 'ani-20', category: 'animal-adventures', age: 'all', tags: ['pets', 'party'], text: 'While the humans attend a holiday dinner next door, the household dog, cat, and budgie host a remarkably civilised midnight snack swap.' },

  // 21. SCHOOL ADVENTURES (20)
  { id: 'sch-01', category: 'school-adventures', age: 'tweens', tags: ['science-fair', 'volcano'], text: 'When a baking-soda volcano science fair project accidentally bubbles neon purple glitter, the whole gymnasium cheers.' },
  { id: 'sch-02', category: 'school-adventures', age: 'kids', tags: ['locker', 'portal'], text: 'Opening dusty Locker 104 reveals not forgotten gym socks, but a hidden stairwell leading up to the school’s long-lost rooftop greenhouse.' },
  { id: 'sch-03', category: 'school-adventures', age: 'tweens', tags: ['bus', 'snowday'], text: 'A creative bus driver takes a scenic snowy detour past the frozen waterfall while singing trivia questions to delay Monday’s pop quiz.' },
  { id: 'sch-04', category: 'school-adventures', age: 'all', tags: ['library', 'club'], text: 'Four students rescue the dusty basement book room by turning it into a cosy storytelling radio studio during rainy recess.' },
  { id: 'sch-05', category: 'school-adventures', age: 'teens', tags: ['newspaper', 'mystery'], text: 'The school newspaper staff investigates who has been anonymously leaving origami owls and encouraging notes on every exam desk.' },
  { id: 'sch-06', category: 'school-adventures', age: 'kids', tags: ['hamster', 'escape'], text: 'Class pet Nibbles the hamster escapes his cedar cage during art period and leads the whole third grade on a gentle paintbrush chase.' },
  { id: 'sch-07', category: 'school-adventures', age: 'tweens', tags: ['field-trip', 'museum'], text: 'During a rainy field trip to the planetarium, two daydreaming classmates accidentally join a senior astronomy docent’s secret star-tour.' },
  { id: 'sch-08', category: 'school-adventures', age: 'teens', tags: ['robotics', 'tournament'], text: 'With ten minutes before the regional robotics finals, the team’s claw servo breaks—and a paperclip plus cocoa lid saves the trophy.' },
  { id: 'sch-09', category: 'school-adventures', age: 'kids', tags: ['recess', 'snow'], text: 'A ten-minute recess becomes an epic architectural project when every grade joins forces to sculpt a thirty-foot snow caterpillar.' },
  { id: 'sch-10', category: 'school-adventures', age: 'tweens', tags: ['choir', 'snowed-in'], text: 'When sudden sleet keeps the afternoon buses parked, teachers and students host an impromptu hallway talent show with flashlight spotlights.' },
  { id: 'sch-11', category: 'school-adventures', age: 'teens', tags: ['time-capsule', 'gym'], text: 'Repainting the old high-school gymnasium stage uncovers a sealed 1976 metal lunchbox filled with predictions for the class of 2026.' },
  { id: 'sch-12', category: 'school-adventures', age: 'kids', tags: ['art', 'mural'], text: 'An accidental splash of cerulean paint across the hallway mural sparks the most joyful collaborative underwater painting in school history.' },
  { id: 'sch-13', category: 'school-adventures', age: 'tweens', tags: ['spelling', 'bee'], text: 'Frozen by stage fright at the spelling bee microphone, a contestant spots her grandfather wiggling his ears in the front row and nails every letter.' },
  { id: 'sch-14', category: 'school-adventures', age: 'all', tags: ['principal', 'mystery'], text: 'Students discover the stern principal actually plays smooth saxophone at the senior centre every Thursday afternoon.' },
  { id: 'sch-15', category: 'school-adventures', age: 'teens', tags: ['debate', 'drama'], text: 'Swapping roles for a mock debate tournament forces two lifelong rivals to argue each other’s viewpoints—and realise they agree.' },
  { id: 'sch-16', category: 'school-adventures', age: 'kids', tags: ['cafeteria', 'cookies'], text: 'Miss Clara’s cafeteria snickerdoodles mysteriously double in size every Friday unless someone shares half with a lonely classmate.' },
  { id: 'sch-17', category: 'school-adventures', age: 'tweens', tags: ['garden', 'pumpkin'], text: 'The school’s tiny courtyard tomato patch grows an absurdly giant winter squash that requires four teachers and a wagon to harvest.' },
  { id: 'sch-18', category: 'school-adventures', age: 'teens', tags: ['radio', 'morning'], text: 'Handed the morning PA announcements for one week, two shy seniors secretly turn daily bulletins into an addictive serialized mystery.' },
  { id: 'sch-19', category: 'school-adventures', age: 'kids', tags: ['boots', 'puddle'], text: 'One mismatched pair of polka-dot rain boots sparks "Silly Sock and Boot Spirit Day" across the entire elementary school.' },
  { id: 'sch-20', category: 'school-adventures', age: 'all', tags: ['substitute', 'stories'], text: 'A cheerful substitute teacher throws out the busywork packet and turns history class into a live roleplay of ancient explorers.' },

  // 22. BEDTIME STORIES (20)
  { id: 'bed-01', category: 'bedtime-stories', age: 'kids', tags: ['moon', 'blanket'], text: 'High above the rooftops, a gentle silver moon weaves soft cloud blankets to tuck in every sleepy squirrel, owl, and dreaming child.' },
  { id: 'bed-02', category: 'bedtime-stories', age: 'all', tags: ['train', 'dreams'], text: 'At bedtime, a quiet velvet train glides silently past starlit windows, collecting worried thoughts and leaving warm pillows behind.' },
  { id: 'bed-03', category: 'bedtime-stories', age: 'kids', tags: ['bear', 'yawn'], text: 'One tiny yawn from a sleepy cub travels from birch tree to river bank, gently convincing the whole forest it is time for slumber.' },
  { id: 'bed-04', category: 'bedtime-stories', age: 'all', tags: ['lantern', 'fireflies'], text: 'Seven kind fireflies take turns glowing softly beside a nursery windowsill so a nervous puppy isn’t afraid of the dark.' },
  { id: 'bed-05', category: 'bedtime-stories', age: 'kids', tags: ['cloud', 'boat'], text: 'A paper boat folded from a favourite story page sails across a peaceful midnight sky-sea shimmering with marshmallow islands.' },
  { id: 'bed-06', category: 'bedtime-stories', age: 'all', tags: ['stars', 'counting'], text: 'Instead of counting sheep, a sleepy shepherd counts twinkling constellations that gently wink back whenever someone smiles.' },
  { id: 'bed-07', category: 'bedtime-stories', age: 'kids', tags: ['pillow', 'feather'], text: 'A magic goose-down pillow whispers calming tales of sunlit meadows, slow rivers, and warm summer afternoons.' },
  { id: 'bed-08', category: 'bedtime-stories', age: 'all', tags: ['owl', 'lullaby'], text: 'Each evening at eight, Mother Owl hums a soft three-note lullaby that drifts through chimney tops and settles restless dreams.' },
  { id: 'bed-09', category: 'bedtime-stories', age: 'kids', tags: ['teddy', 'patrol'], text: 'Once the bedside lamp clicks off, a brave patchwork teddy bear gently checks under the bed only to invite dust bunnies to tea.' },
  { id: 'bed-10', category: 'bedtime-stories', age: 'all', tags: ['rain', 'roof'], text: 'Raindrops tap a steady, soothing rhythm on the attic shingles like tiny silver fingers playing a sleepy piano.' },
  { id: 'bed-11', category: 'bedtime-stories', age: 'kids', tags: ['whale', 'ocean'], text: 'Beneath calm moonlight, a baby blue whale drifts slowly beside her mother, listening to the gentle song of distant tides.' },
  { id: 'bed-12', category: 'bedtime-stories', age: 'all', tags: ['snow', 'hush'], text: 'Quiet snow falls steadily over the sleeping town, wrapping every mailbox, fencepost, and garden swing in marshmallow hush.' },
  { id: 'bed-13', category: 'bedtime-stories', age: 'kids', tags: ['dragon', 'ember'], text: 'A drowsy baby dragon curls up on a velvet cushion, breathing out warm cinnamon-scented puffs instead of fiery sparks.' },
  { id: 'bed-14', category: 'bedtime-stories', age: 'all', tags: ['clock', 'tick'], text: 'The hallway grandfather clock slows its gentle tick-tock into a comforting heartbeat that lulls the whole house to rest.' },
  { id: 'bed-15', category: 'bedtime-stories', age: 'kids', tags: ['kitten', 'yarn'], text: 'Three tired kittens chase one soft golden moonbeam across the rug before curling into a purring pretzel by the radiator.' },
  { id: 'bed-16', category: 'bedtime-stories', age: 'all', tags: ['garden', 'night'], text: 'At dusk, sleepy sunflowers fold their petals inward to dream of warm bees, soft breezes, and tomorrow’s sunrise.' },
  { id: 'bed-17', category: 'bedtime-stories', age: 'kids', tags: ['star', 'pocket'], text: 'A wandering little star loses its glow for a moment until a child’s quiet bedtime thank-you wish lights it brightly again.' },
  { id: 'bed-18', category: 'bedtime-stories', age: 'all', tags: ['cabin', 'hearth'], text: 'Inside a timber cabin, embers snap softly behind the hearth screen while grandparents whisper warm memories of long ago.' },
  { id: 'bed-19', category: 'bedtime-stories', age: 'kids', tags: ['hedgehog', 'quilt'], text: 'Tiny woodland creatures stitch fallen autumn leaves into a cosy patchwork blanket for their winter nap.' },
  { id: 'bed-20', category: 'bedtime-stories', age: 'all', tags: ['dream', 'library'], text: 'Every good story read aloud before sleep floats upward into the Dream Library, waiting gently for morning.’s next adventure.' },

  // 23. HUMOROUS MYSTERIES (20)
  { id: 'hum-01', category: 'humorous-mysteries', age: 'all', tags: ['pickle', 'heist'], text: 'Someone steals the county fair’s prizewinning three-foot dill pickle—and every suspect in town mysteriously smells of garlic and vinegar.' },
  { id: 'hum-02', category: 'humorous-mysteries', age: 'kids', tags: ['socks', 'dryer'], text: 'A junior detective investigates why every single left sock in the apartment building vanishes from the basement laundry room on Wednesdays.' },
  { id: 'hum-03', category: 'humorous-mysteries', age: 'all', tags: ['mustache', 'portrait'], text: 'Every formal oil portrait in City Hall wakes up Monday morning sporting a tiny neatly drawn neon-pink handlebar mustache.' },
  { id: 'hum-04', category: 'humorous-mysteries', age: 'tweens', tags: ['cheese', 'cat'], text: 'When a gourmet cheddar wheel disappears during the Mayor’s tea, the chief detective suspects either the butler or an unusually round tabby.' },
  { id: 'hum-05', category: 'humorous-mysteries', age: 'all', tags: ['trombone', 'band'], text: 'Right before the holiday parade, the marching band’s tubas vanish—replaced by seventeen inflatable flamingos wearing tiny bow ties.' },
  { id: 'hum-06', category: 'humorous-mysteries', age: 'tweens', tags: ['recipe', 'soup'], text: 'Someone swaps the secret spice jar at the chilli cook-off with sparkling edible confetti, turning every judge’s beard bright magenta.' },
  { id: 'hum-07', category: 'humorous-mysteries', age: 'all', tags: ['gnome', 'trip'], text: 'Mr. Henderson’s missing lawn flamingo suddenly mails him scenic vacation postcards from Paris, Tokyo, and the local post office.' },
  { id: 'hum-08', category: 'humorous-mysteries', age: 'teens', tags: ['trophy', 'bowling'], text: 'At the Golden Pin Bowling Alley, the championship shoe trophy vanishes—leaving size-14 banana-peel footprints across lane four.' },
  { id: 'hum-09', category: 'humorous-mysteries', age: 'all', tags: ['goose', 'keys'], text: 'The town clerk’s keys disappear every afternoon at 3:15 PM, and the only eyewitnesses are three unusually smug park ducks.' },
  { id: 'hum-10', category: 'humorous-mysteries', age: 'kids', tags: ['pudding', 'party'], text: 'A giant holiday trifle vanishes from the sideboard while everyone is looking at Uncle Ted’s magic trick—except for one suspiciously wobbly sofa cushion.' },
  { id: 'hum-11', category: 'humorous-mysteries', age: 'all', tags: ['mailbox', 'poetry'], text: 'Every neighbour’s utility bill arrives mysteriously rewritten as terrible rhyming limericks signed "The Meter Phantom."' },
  { id: 'hum-12', category: 'humorous-mysteries', age: 'tweens', tags: ['trophy', 'dogshow'], text: 'At the annual mutt talent show, the Best-Behaved Dog ribbon goes missing—and every poodle has an airtight, deeply suspicious alibi.' },
  { id: 'hum-13', category: 'humorous-mysteries', age: 'all', tags: ['pie', 'window'], text: 'A detective who sneezes whenever near cinnamon must solve the Great Cinnamon-Roll Caper without blowing away the flour footprints.' },
  { id: 'hum-14', category: 'humorous-mysteries', age: 'teens', tags: ['museum', 'hat'], text: 'A burglar breaks into the wax museum solely to swap every historical king’s crown for fuzzy winter earmuffs.' },
  { id: 'hum-15', category: 'humorous-mysteries', age: 'all', tags: ['chair', 'office'], text: 'Every swivel chair in the town hall gets mysteriously adjusted to slightly different squeak pitches, forming a musical scale when spun.' },
  { id: 'hum-16', category: 'humorous-mysteries', age: 'kids', tags: ['cake', 'squirrel'], text: 'Two kid sleuths investigate how an entire birthday cake vanished through a locked screen door—until they notice crumbs leading up the oak tree.' },
  { id: 'hum-17', category: 'humorous-mysteries', age: 'all', tags: ['library', 'rubber-duck'], text: 'Every mystery novel in the public library suddenly contains a tiny yellow rubber duck tucked gently inside chapter seven.' },
  { id: 'hum-18', category: 'humorous-mysteries', age: 'tweens', tags: ['clock', 'chirp'], text: 'Every cuckoo clock in Clockmaker’s Alley starts yelling "WAFFLES!" instead of "CUCKOO!" precisely at noon.' },
  { id: 'hum-19', category: 'humorous-mysteries', age: 'all', tags: ['umbrella', 'dance'], text: 'Investigating why all town umbrellas invert simultaneously at 4 PM leads a clumsy detective straight to an eccentric weather inventor.' },
  { id: 'hum-20', category: 'humorous-mysteries', age: 'teens', tags: ['statue', 'scarf'], text: 'Every cold snap, the bronze statue of Admiral Finch acquires an even longer hand-knitted rainbow scarf overnight—and nobody admits to knitting it.' },

  // 24. FANTASY ROMANCE (20)
  { id: 'fro-01', category: 'fantasy-romance', age: 'teens', tags: ['potions', 'baker'], text: 'A clumsy potion maker and the enchanted bakery’s calm pastry chef keep accidentally swapping delivery baskets—and falling for each other’s notes.' },
  { id: 'fro-02', category: 'fantasy-romance', age: 'all', tags: ['lantern', 'forest'], text: 'Two rival mapmakers charting the Whispering Woods discover their enchanted compasses stubbornly refuse to point anywhere except toward each other.' },
  { id: 'fro-03', category: 'fantasy-romance', age: 'teens', tags: ['starlight', 'ball'], text: 'At the Solstice Starlight Ball, a shy illusionist weaves tiny constellations for a guest who doesn’t realise they are the masked prince.' },
  { id: 'fro-04', category: 'fantasy-romance', age: 'all', tags: ['library', 'spell'], text: 'Whenever two scholars touch the same ancient spellbook in the Arcane Archive, golden sparks translate their unspoken shy compliments.' },
  { id: 'fro-05', category: 'fantasy-romance', age: 'teens', tags: ['dragon', 'knight'], text: 'Sent to negotiate peace with a fierce silver dragon, a gentle knight ends up bonding with the dragon’s fiercely protective tea-brewing guardian.' },
  { id: 'fro-06', category: 'fantasy-romance', age: 'all', tags: ['flower', 'garden'], text: 'A winter sprite who melts snow too quickly and an autumn botanist team up to bloom a single frost-proof rose for the village festival.' },
  { id: 'fro-07', category: 'fantasy-romance', age: 'teens', tags: ['clock', 'cursed'], text: 'Under a playful enchantment that turns every spoken boast into harmless bubbles, two proud duellists finally speak from the heart.' },
  { id: 'fro-08', category: 'fantasy-romance', age: 'all', tags: ['letters', 'owl'], text: 'Two pen-pals exchanging letters by sleepy messenger owl for three winters finally meet at the enchanted lantern market.' },
  { id: 'fro-09', category: 'fantasy-romance', age: 'teens', tags: ['cloak', 'moon'], text: 'A moonlight seamstress and a royal courier race across floating cloud bridges to mend a torn treaty ribbon—finding love along the seams.' },
  { id: 'fro-10', category: 'fantasy-romance', age: 'all', tags: ['music', 'harp'], text: 'Every evening, an enchanted harbour harp answers the melody of a passing ferryman’s whistle until both players dare to meet on the pier.' },
  { id: 'fro-11', category: 'fantasy-romance', age: 'teens', tags: ['mirror', 'portal'], text: 'Two apprentice mages stationed in opposite winter towers share tea and jokes across a scrying mirror before meeting on the solstice bridge.' },
  { id: 'fro-12', category: 'fantasy-romance', age: 'all', tags: ['teashop', 'charm'], text: 'A gentle hedge-wizard brews courage-tea every morning just to work up the nerve to ask the smiling clockmaker to the lantern parade.' },
  { id: 'fro-13', category: 'fantasy-romance', age: 'teens', tags: ['wings', 'sky'], text: 'An earthbound cartographer builds winged boots purely to keep up with the sky-messenger who drops wildflowers onto her drafting desk.' },
  { id: 'fro-14', category: 'fantasy-romance', age: 'all', tags: ['frost', 'hearth'], text: 'When a frost-sculptor’s creations keep melting near a cheerful glassblower’s studio, they combine talents to craft crystal-and-ice chandeliers.' },
  { id: 'fro-15', category: 'fantasy-romance', age: 'teens', tags: ['crown', 'bard'], text: 'A wandering bard singing cheerful ballads in disguise captures the heart of the kingdom’s overworked royal archivist.' },
  { id: 'fro-16', category: 'fantasy-romance', age: 'all', tags: ['umbrella', 'magic'], text: 'Sharing one levitating umbrella through enchanted golden rain turns two polite strangers into lifelong adventure partners.' },
  { id: 'fro-17', category: 'fantasy-romance', age: 'teens', tags: ['phoenix', 'inn'], text: 'Running a bustling crossroads inn for weary wizards leaves no time for romance—until a stranded dragon-tamer offers to help wash dishes.' },
  { id: 'fro-18', category: 'fantasy-romance', age: 'all', tags: ['key', 'heart'], text: 'A locksmith who opens enchanted doors meets a traveller carrying a tiny brass locket that only hums when they stand nearby.' },
  { id: 'fro-19', category: 'fantasy-romance', age: 'teens', tags: ['boat', 'aurora'], text: 'Guiding a glowing swan-boat beneath dancing northern lights, two former academy rivals confess they always cheered for each other.' },
  { id: 'fro-20', category: 'fantasy-romance', age: 'all', tags: ['ribbon', 'destiny'], text: 'Invisible golden story-threads gently tug two daydreamers together every time both reach for the same forgotten fairy-tale book.' },

  // 25. SCIENCE FICTION THRILLER (20)
  { id: 'sft-01', category: 'scifi-thriller', age: 'teens', tags: ['airlock', 'oxygen'], text: 'With orbital station power dropping during a solar storm, a rookie engineer has eighteen minutes to manually reboot the greenhouse life-support core.' },
  { id: 'sft-02', category: 'scifi-thriller', age: 'tweens', tags: ['satellite', 'signal'], text: 'A backyard ham-radio teen intercepts an encrypted distress beacon bouncing off a rogue weather satellite—and someone tries to jam her frequency.' },
  { id: 'sft-03', category: 'scifi-thriller', age: 'teens', tags: ['ai', 'train'], text: 'A high-speed maglev express refuses to stop at Central Station when an outdated safety protocol misreads a snowstorm as a meteor strike.' },
  { id: 'sft-04', category: 'scifi-thriller', age: 'tweens', tags: ['dome', 'seal'], text: 'When a hairline frost crack appears in Moonbase Beta’s outer biodome, two siblings race robotic welders to patch the seal before dawn.' },
  { id: 'sft-05', category: 'scifi-thriller', age: 'teens', tags: ['simulation', 'glitch'], text: 'During a routine VR training exercise, every exit menu disappears—forcing the cadets to solve an encrypted physical puzzle inside the simulator.' },
  { id: 'sft-06', category: 'scifi-thriller', age: 'tweens', tags: ['robot', 'override'], text: 'A city’s helpful traffic drones suddenly begin herding every autonomous bus toward an abandoned bridge—and one kid spots the rogue antenna.' },
  { id: 'sft-07', category: 'scifi-thriller', age: 'teens', tags: ['comet', 'mining'], text: 'Trapped inside an icy comet cavern after a tremor seals the hatch, two surveyors follow faint geothermal pulses toward an alternate exit.' },
  { id: 'sft-08', category: 'scifi-thriller', age: 'tweens', tags: ['lab', 'portal'], text: 'An experimental gravity-wave ring stays open past shutdown, slowly pulling every metal object in the science wing toward the basement.' },
  { id: 'sft-09', category: 'scifi-thriller', age: 'teens', tags: ['clone', 'badge'], text: 'Scanning into the orbital archive, a security intern watches camera footage of herself entering the vault twenty minutes earlier.' },
  { id: 'sft-10', category: 'scifi-thriller', age: 'tweens', tags: ['submarine', 'sensor'], text: 'Piloting an autonomous deep-sea research pod, two teens lose radio contact right as massive bioluminescent silhouettes circle the floodlights.' },
  { id: 'sft-11', category: 'scifi-thriller', age: 'teens', tags: ['beacon', 'europa'], text: 'An ice-drill crew on Europa uncovers an artificial metallic humming sphere twenty metres below the surface—just as communications static hits.' },
  { id: 'sft-12', category: 'scifi-thriller', age: 'tweens', tags: ['hologram', 'cipher'], text: 'A glitching museum hologram starts flashing urgent security coordinates to anyone wearing a blue winter coat.' },
  { id: 'sft-13', category: 'scifi-thriller', age: 'teens', tags: ['reactor', 'dock'], text: 'While towing a drifting antique satellite clear of a busy spaceport, a pilot realises its sleeping thrusters just powered back online.' },
  { id: 'sft-14', category: 'scifi-thriller', age: 'tweens', tags: ['drone', 'forest'], text: 'Lost in a misty redwood reserve when their GPS goes dark, campers must outsmart an overzealous patrol drone hunting a missing sample.' },
  { id: 'sft-15', category: 'scifi-thriller', age: 'teens', tags: ['memory', 'lock'], text: 'Waking in an unfamiliar orbital clinic with a blank mission log, an astronaut reconstructs the past three hours using voice notes left by her robot.' },
  { id: 'sft-16', category: 'scifi-thriller', age: 'tweens', tags: ['power', 'grid'], text: 'A smart-city winter power grid begins pulsing emergency shutdown codes in Morse—and only the robotics club recognises the pattern.' },
  { id: 'sft-17', category: 'scifi-thriller', age: 'teens', tags: ['capsule', 'reentry'], text: 'With heat-shield telemetry flickering offline, an orbital cargo pilot guides a manual landing using starlight and a stopwatch.' },
  { id: 'sft-18', category: 'scifi-thriller', age: 'tweens', tags: ['clock', 'quantum'], text: 'A pocket quantum chronometer starts counting backward toward zero while every shadow in the laboratory freezes in place.' },
  { id: 'sft-19', category: 'scifi-thriller', age: 'teens', tags: ['signal', 'mirror'], text: 'Using orbital solar mirrors, an isolated Mars relay team must flash an urgent warning to Earth before a dust storm swallows the array.' },
  { id: 'sft-20', category: 'scifi-thriller', age: 'tweens', tags: ['rover', 'crater'], text: 'Remote-driving a rescue rover across a crumbling lunar ridge, two students have ninety seconds of battery left to reach a stranded probe.' }
);

window.COZY_DATA.SVG_PALETTES = {
  festive: { label: 'Festive Holiday', sky: '#131B2E', primary: '#9E1B32', secondary: '#1B4D3E', accent: '#D4A843', snow: '#FDF8F0' },
  winter:  { label: 'Winter Frost',    sky: '#1D3557', primary: '#4A7C9B', secondary: '#2B5876', accent: '#F1FAEE', snow: '#DCEAF5' },
  warmth:  { label: 'Fireside Gold',   sky: '#4A3228', primary: '#C86D51', secondary: '#7D4E38', accent: '#F4C95D', snow: '#FDF8F0' },
  cosmic:  { label: 'Starlight Cosmic',sky: '#0B1026', primary: '#6C5CE7', secondary: '#00A896', accent: '#FFE66D', snow: '#E0FBFC' },
  forest:  { label: 'Emerald Meadow',  sky: '#264653', primary: '#2A9D8F', secondary: '#1B4D3E', accent: '#E9C46A', snow: '#F4F1DE' }
};

window.COZY_DATA.SVG_ILLUSTRATIONS = [
  {
    id: 'christmas-tree',
    name: 'Twinkling Christmas Tree',
    category: 'Christmas Trees',
    genres: ['christmas', 'winter-holidays', 'family'],
    keywords: ['christmas', 'tree', 'present', 'ornament', 'santa', 'eve', 'star', 'gift'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Twinkling Christmas tree illustration">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="54" cy="40" r="2" fill="{snow}" opacity="0.8"/><circle cx="304" cy="36" r="2.5" fill="{snow}" opacity="0.8"/><circle cx="110" cy="28" r="2" fill="{accent}"/>
      <ellipse cx="180" cy="204" rx="138" ry="18" fill="{snow}" opacity="0.9"/>
      <rect x="166" y="168" width="28" height="28" rx="4" fill="#6F4E37"/>
      <polygon points="180,36 122,102 238,102" fill="{secondary}"/>
      <polygon points="180,68 106,142 254,142" fill="{secondary}"/>
      <polygon points="180,104 90,176 270,176" fill="{secondary}"/>
      <polygon points="180,18 186,31 200,32 189,41 192,55 180,47 168,55 171,41 160,32 174,31" fill="{accent}"/>
      <circle cx="158" cy="92" r="6" fill="{primary}"/><circle cx="204" cy="95" r="6" fill="{accent}"/>
      <circle cx="142" cy="130" r="7" fill="{accent}"/><circle cx="188" cy="126" r="7" fill="{primary}"/><circle cx="222" cy="134" r="6" fill="{snow}"/>
      <circle cx="126" cy="164" r="7" fill="{primary}"/><circle cx="174" cy="160" r="7" fill="{accent}"/><circle cx="232" cy="165" r="7" fill="{primary}"/>
      <rect x="114" y="176" width="32" height="24" rx="4" fill="{primary}"/><rect x="127" y="176" width="6" height="24" fill="{accent}"/>
      <rect x="218" y="178" width="28" height="22" rx="4" fill="{accent}"/><rect x="229" y="178" width="6" height="22" fill="{primary}"/>
    </svg>`
  },
  {
    id: 'winter-cabin',
    name: 'Cosy Winter Cabin',
    category: 'Winter Cabins',
    genres: ['winter-holidays', 'family', 'bedtime-stories', 'christmas'],
    keywords: ['cabin', 'fireplace', 'snow', 'cocoa', 'hearth', 'window', 'winter', 'home'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cosy snow-covered winter cabin">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="298" cy="46" r="22" fill="{accent}" opacity="0.9"/>
      <path d="M0,165 Q90,145 180,162 T360,158 L360,220 L0,220 Z" fill="{snow}"/>
      <rect x="234" y="64" width="22" height="44" fill="#6F4E37"/>
      <circle cx="248" cy="48" r="9" fill="{snow}" opacity="0.55"/><circle cx="258" cy="34" r="12" fill="{snow}" opacity="0.38"/>
      <rect x="108" y="112" width="144" height="72" rx="4" fill="#7D4E38"/>
      <polygon points="94,116 180,62 266,116" fill="{primary}" stroke="{snow}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="166" y="138" width="28" height="46" rx="4" fill="{secondary}"/>
      <rect x="122" y="132" width="30" height="26" rx="4" fill="{accent}" stroke="#4A3228" stroke-width="3"/>
      <rect x="208" y="132" width="30" height="26" rx="4" fill="{accent}" stroke="#4A3228" stroke-width="3"/>
      <polygon points="48,170 68,118 88,170" fill="{secondary}"/><polygon points="282,172 304,112 326,172" fill="{secondary}"/>
    </svg>`
  },
  {
    id: 'snowy-landscape',
    name: 'Moonlit Snowy Landscape',
    category: 'Snowy Landscapes',
    genres: ['winter-holidays', 'bedtime-stories', 'adventure'],
    keywords: ['snow', 'aurora', 'frost', 'blizzard', 'sled', 'pond', 'ice', 'moonlight'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Snowy landscape under northern lights">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <path d="M20,66 Q110,20 190,62 T340,42" fill="none" stroke="{secondary}" stroke-width="18" stroke-linecap="round" opacity="0.45"/>
      <path d="M40,82 Q130,36 220,76 T340,58" fill="none" stroke="{accent}" stroke-width="8" stroke-linecap="round" opacity="0.38"/>
      <circle cx="72" cy="48" r="18" fill="{snow}" opacity="0.95"/>
      <path d="M0,152 Q95,126 190,152 T360,145 L360,220 L0,220 Z" fill="{snow}" opacity="0.88"/>
      <path d="M0,174 Q140,152 240,178 T360,168 L360,220 L0,220 Z" fill="#FFFFFF"/>
      <g fill="{secondary}">
        <polygon points="55,165 70,120 85,165"/><polygon points="278,168 296,112 314,168"/><polygon points="314,172 328,132 342,172"/>
      </g>
      <circle cx="130" cy="42" r="2.5" fill="{snow}"/><circle cx="230" cy="34" r="2" fill="{snow}"/><circle cx="290" cy="88" r="2.5" fill="{snow}"/>
    </svg>`
  },
  {
    id: 'castle',
    name: 'Enchanted Castle',
    category: 'Castles',
    genres: ['fantasy', 'fairy-tales', 'fantasy-romance'],
    keywords: ['castle', 'kingdom', 'princess', 'prince', 'crown', 'tower', 'knight', 'ballroom'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enchanted storybook castle">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="292" cy="52" r="24" fill="{accent}" opacity="0.85"/>
      <path d="M0,176 Q180,154 360,176 L360,220 L0,220 Z" fill="{secondary}"/>
      <rect x="96" y="106" width="168" height="74" fill="{snow}" opacity="0.95"/>
      <rect x="86" y="84" width="38" height="96" fill="#E6D6BA"/><polygon points="82,84 105,46 128,84" fill="{primary}"/>
      <rect x="236" y="84" width="38" height="96" fill="#E6D6BA"/><polygon points="232,84 255,46 278,84" fill="{primary}"/>
      <rect x="152" y="66" width="56" height="114" fill="{snow}"/><polygon points="146,66 180,24 214,66" fill="{primary}"/>
      <path d="M162,180 L162,142 A18,18 0 0,1 198,142 L198,180 Z" fill="#6F4E37"/>
      <rect x="172" y="86" width="16" height="24" rx="8" fill="{accent}"/>
      <line x1="180" y1="24" x2="180" y2="10" stroke="{accent}" stroke-width="3"/><polygon points="180,10 202,16 180,22" fill="{accent}"/>
    </svg>`
  },
  {
    id: 'forest',
    name: 'Whispering Pine Forest',
    category: 'Forests',
    genres: ['fantasy', 'adventure', 'animal-adventures', 'fairy-tales'],
    keywords: ['forest', 'woods', 'tree', 'oak', 'pine', 'owl', 'fox', 'trail', 'lantern'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glowing whispering forest">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="180" cy="60" r="36" fill="{accent}" opacity="0.22"/>
      <path d="M0,174 Q180,156 360,174 L360,220 L0,220 Z" fill="{secondary}"/>
      <polygon points="44,182 82,68 120,182" fill="{secondary}" opacity="0.95"/>
      <polygon points="118,182 158,52 198,182" fill="{secondary}"/>
      <polygon points="200,184 244,62 288,184" fill="{secondary}"/>
      <polygon points="264,186 304,80 344,186" fill="{secondary}" opacity="0.9"/>
      <path d="M150,220 Q176,188 192,170 Q206,186 220,220 Z" fill="{accent}" opacity="0.55"/>
      <circle cx="116" cy="128" r="4" fill="{accent}"/><circle cx="196" cy="108" r="4.5" fill="{accent}"/><circle cx="246" cy="142" r="3.5" fill="{accent}"/>
    </svg>`
  },
  {
    id: 'village',
    name: 'Lantern Village Square',
    category: 'Villages',
    genres: ['magical-realism', 'comedy', 'romance', 'historical-fiction'],
    keywords: ['village', 'town', 'bakery', 'shop', 'street', 'market', 'neighbour', 'clocktower'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cosy lantern-lit village">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <rect x="0" y="176" width="360" height="44" fill="{snow}" opacity="0.92"/>
      <rect x="34" y="106" width="84" height="72" fill="#E6D6BA"/><polygon points="28,108 76,68 124,108" fill="{primary}"/>
      <rect x="136" y="84" width="88" height="94" fill="{snow}"/><polygon points="128,86 180,44 232,86" fill="{secondary}"/>
      <rect x="242" y="112" width="84" height="66" fill="#E9C46A"/><polygon points="236,114 284,78 332,114" fill="{primary}"/>
      <rect x="62" y="132" width="28" height="46" fill="#6F4E37"/>
      <rect x="164" y="110" width="32" height="26" rx="4" fill="{accent}"/>
      <circle cx="180" cy="68" r="10" fill="{accent}" stroke="#4A3228" stroke-width="2"/>
      <rect x="270" y="132" width="26" height="24" rx="4" fill="{accent}"/>
    </svg>`
  },
  {
    id: 'robot',
    name: 'Friendly Companion Robot',
    category: 'Robots',
    genres: ['scifi', 'comedy', 'school-adventures'],
    keywords: ['robot', 'android', 'circuit', 'gadget', 'machine', 'ai', 'thunder', 'drone'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Friendly companion robot">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="180" cy="116" r="78" fill="{accent}" opacity="0.14"/>
      <line x1="180" y1="36" x2="180" y2="58" stroke="{snow}" stroke-width="4"/>
      <circle cx="180" cy="32" r="7" fill="{accent}"/>
      <rect x="130" y="58" width="100" height="64" rx="16" fill="{snow}" stroke="{secondary}" stroke-width="4"/>
      <circle cx="158" cy="88" r="11" fill="{primary}"/><circle cx="202" cy="88" r="11" fill="{primary}"/>
      <circle cx="160" cy="85" r="3.5" fill="#FFFFFF"/><circle cx="204" cy="85" r="3.5" fill="#FFFFFF"/>
      <path d="M162,106 Q180,116 198,106" fill="none" stroke="{secondary}" stroke-width="4" stroke-linecap="round"/>
      <rect x="120" y="128" width="120" height="68" rx="14" fill="{secondary}" stroke="{snow}" stroke-width="3"/>
      <circle cx="180" cy="160" r="16" fill="{primary}"/><path d="M174,160 L180,152 L186,160 L180,168 Z" fill="{accent}"/>
      <rect x="96" y="138" width="20" height="44" rx="10" fill="{accent}"/><rect x="244" y="138" width="20" height="44" rx="10" fill="{accent}"/>
    </svg>`
  },
  {
    id: 'spacecraft',
    name: 'Starlight Cruiser',
    category: 'Spacecraft',
    genres: ['space-exploration', 'scifi', 'scifi-thriller'],
    keywords: ['spaceship', 'rocket', 'starship', 'orbit', 'airlock', 'pilot', 'astronaut', 'launch'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spacecraft soaring past stars">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="52" cy="48" r="2.5" fill="{snow}"/><circle cx="306" cy="44" r="3" fill="{accent}"/><circle cx="264" cy="166" r="2" fill="{snow}"/><circle cx="88" cy="176" r="2.5" fill="{snow}"/>
      <g transform="rotate(-22 180 110)">
        <polygon points="88,102 52,110 88,118" fill="{accent}"/>
        <polygon points="122,82 96,56 152,82" fill="{primary}"/><polygon points="122,138 96,164 152,138" fill="{primary}"/>
        <ellipse cx="186" cy="110" rx="76" ry="32" fill="{snow}" stroke="{secondary}" stroke-width="4"/>
        <path d="M234,88 Q272,110 234,132 Z" fill="{primary}"/>
        <circle cx="176" cy="110" r="14" fill="{secondary}" stroke="{accent}" stroke-width="3"/>
        <circle cx="210" cy="110" r="9" fill="{secondary}" stroke="{accent}" stroke-width="2"/>
      </g>
    </svg>`
  },
  {
    id: 'planet',
    name: 'Ringed Wonder Planet',
    category: 'Planets',
    genres: ['space-exploration', 'scifi', 'scifi-thriller'],
    keywords: ['planet', 'moon', 'comet', 'galaxy', 'saturn', 'nebula', 'cosmos', 'telescope'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ringed planet in deep space">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="62" cy="52" r="2.5" fill="{snow}"/><circle cx="304" cy="64" r="3" fill="{accent}"/><circle cx="120" cy="36" r="2" fill="{snow}"/><circle cx="282" cy="176" r="2.5" fill="{snow}"/>
      <circle cx="76" cy="158" r="16" fill="{snow}" opacity="0.85"/>
      <circle cx="188" cy="110" r="54" fill="{primary}"/>
      <path d="M142,96 Q188,80 234,96" fill="none" stroke="{accent}" stroke-width="6" opacity="0.55"/>
      <ellipse cx="188" cy="114" rx="108" ry="24" transform="rotate(-14 188 114)" fill="none" stroke="{accent}" stroke-width="9"/>
      <ellipse cx="188" cy="114" rx="92" ry="18" transform="rotate(-14 188 114)" fill="none" stroke="{snow}" stroke-width="4" opacity="0.7"/>
    </svg>`
  },
  {
    id: 'dragon',
    name: 'Friendly Hearth Dragon',
    category: 'Dragons',
    genres: ['fantasy', 'fairy-tales', 'comedy'],
    keywords: ['dragon', 'wings', 'fire', 'ember', 'marshmallow', 'scales', 'cave'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Friendly storybook dragon">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <path d="M0,182 Q180,164 360,182 L360,220 L0,220 Z" fill="{secondary}" opacity="0.65"/>
      <path d="M146,118 C110,64 68,78 96,128 C112,124 128,124 146,134 Z" fill="{accent}"/>
      <ellipse cx="182" cy="144" rx="48" ry="38" fill="{primary}"/>
      <path d="M224,158 C264,162 284,136 266,118 C272,138 254,148 224,148 Z" fill="{primary}"/>
      <circle cx="166" cy="90" r="32" fill="{primary}"/>
      <polygon points="150,62 158,44 166,60" fill="{accent}"/><polygon points="172,60 182,44 188,62" fill="{accent}"/>
      <circle cx="154" cy="86" r="6" fill="{snow}"/><circle cx="153" cy="86" r="3" fill="#131B2E"/>
      <path d="M140,100 Q154,108 168,100" fill="none" stroke="{snow}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="182" cy="150" rx="26" ry="22" fill="{accent}" opacity="0.85"/>
    </svg>`
  },
  {
    id: 'magical-book',
    name: 'Glowing Spellbook',
    category: 'Magical Books',
    genres: ['fantasy', 'magical-realism', 'school-adventures', 'time-travel'],
    keywords: ['book', 'library', 'story', 'diary', 'page', 'spell', 'reading', 'ink'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open glowing magical book">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="180" cy="108" r="76" fill="{accent}" opacity="0.22"/>
      <path d="M68,118 L180,134 L292,118 L298,174 L180,188 L62,174 Z" fill="{primary}" stroke="{accent}" stroke-width="3"/>
      <path d="M76,108 C118,96 156,104 180,122 L180,174 C152,162 114,160 72,168 Z" fill="{snow}"/>
      <path d="M284,108 C242,96 204,104 180,122 L180,174 C208,162 246,160 288,168 Z" fill="{snow}"/>
      <g fill="{accent}">
        <polygon points="180,44 185,58 199,59 188,67 192,81 180,73 168,81 172,67 161,59 175,58"/>
        <circle cx="132" cy="74" r="4"/><circle cx="228" cy="72" r="4"/><circle cx="154" cy="48" r="2.5"/><circle cx="212" cy="52" r="2.5"/>
      </g>
    </svg>`
  },
  {
    id: 'detective',
    name: 'Sleuth’s Magnifier & Clues',
    category: 'Detectives',
    genres: ['detective', 'mystery', 'humorous-mysteries', 'thriller'],
    keywords: ['detective', 'clue', 'mystery', 'magnifier', 'footprint', 'suspect', 'notebook', 'case'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Detective magnifying glass and clue notes">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <rect x="74" y="42" width="128" height="140" rx="10" fill="{snow}" transform="rotate(-6 138 112)"/>
      <g stroke="{secondary}" stroke-width="4" stroke-linecap="round" opacity="0.45">
        <line x1="94" y1="74" x2="178" y2="66"/><line x1="96" y1="98" x2="168" y2="90"/><line x1="100" y1="122" x2="174" y2="114"/>
      </g>
      <text x="120" y="160" font-size="34" font-weight="bold" fill="{primary}">?</text>
      <line x1="238" y1="138" x2="292" y2="190" stroke="#6F4E37" stroke-width="14" stroke-linecap="round"/>
      <circle cx="206" cy="106" r="46" fill="{accent}" fill-opacity="0.25" stroke="{accent}" stroke-width="8"/>
      <path d="M182,86 A26,26 0 0,1 214,76" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'animals',
    name: 'Woodland Animal Friends',
    category: 'Animals',
    genres: ['animal-adventures', 'bedtime-stories', 'friendship'],
    keywords: ['fox', 'cat', 'dog', 'owl', 'bear', 'rabbit', 'squirrel', 'bird', 'pet'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cheerful woodland fox illustration">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <path d="M0,170 Q180,154 360,170 L360,220 L0,220 Z" fill="{secondary}"/>
      <ellipse cx="222" cy="164" rx="44" ry="18" fill="{primary}" transform="rotate(-14 222 164)"/>
      <circle cx="256" cy="154" r="14" fill="{snow}"/>
      <ellipse cx="164" cy="152" rx="34" ry="38" fill="{primary}"/>
      <polygon points="124,78 134,42 154,68" fill="{primary}"/><polygon points="174,68 194,42 204,78" fill="{primary}"/>
      <ellipse cx="164" cy="94" rx="42" ry="34" fill="{primary}"/>
      <path d="M126,100 Q164,134 202,100 Q182,126 164,128 Q146,126 126,100 Z" fill="{snow}"/>
      <circle cx="148" cy="88" r="5" fill="#131B2E"/><circle cx="180" cy="88" r="5" fill="#131B2E"/><circle cx="164" cy="112" r="5.5" fill="#131B2E"/>
    </svg>`
  },
  {
    id: 'ocean',
    name: 'Sparkling Ocean Voyage',
    category: 'Oceans',
    genres: ['adventure', 'historical-fiction', 'animal-adventures'],
    keywords: ['ocean', 'sea', 'ship', 'boat', 'lighthouse', 'harbour', 'island', 'whale'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sailboat on moonlit ocean waves">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="288" cy="54" r="22" fill="{accent}"/>
      <path d="M174,56 L174,142 L116,142 Z" fill="{snow}"/><path d="M180,68 L180,142 L226,142 Z" fill="{accent}"/>
      <path d="M110,148 L242,148 L224,174 L128,174 Z" fill="{primary}"/>
      <path d="M0,168 Q45,152 90,168 T180,168 T270,168 T360,168 L360,220 L0,220 Z" fill="{secondary}"/>
      <path d="M0,186 Q45,174 90,186 T180,186 T270,186 T360,186 L360,220 L0,220 Z" fill="#4A7C9B" opacity="0.8"/>
    </svg>`
  },
  {
    id: 'mountains',
    name: 'Alpine Peaks & Express',
    category: 'Mountains',
    genres: ['adventure', 'thriller', 'winter-holidays'],
    keywords: ['mountain', 'peak', 'summit', 'glacier', 'train', 'ridge', 'climb', 'valley'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Snow-capped alpine mountain peaks">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="96" cy="56" r="22" fill="{accent}" opacity="0.9"/>
      <polygon points="20,196 116,58 212,196" fill="{secondary}"/>
      <polygon points="94,90 116,58 138,90 124,84 116,94 108,84" fill="{snow}"/>
      <polygon points="130,196 238,44 346,196" fill="#4A7C9B"/>
      <polygon points="212,82 238,44 264,82 250,75 238,88 226,75" fill="{snow}"/>
      <path d="M0,184 Q180,166 360,184 L360,220 L0,220 Z" fill="{snow}"/>
    </svg>`
  },
  {
    id: 'city',
    name: 'Starlit City Skyline',
    category: 'Cities',
    genres: ['superheroes', 'romance', 'drama', 'scifi-thriller'],
    keywords: ['city', 'skyline', 'street', 'subway', 'hero', 'apartment', 'bus', 'café'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Warm illuminated city skyline">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="60" cy="48" r="18" fill="{accent}" opacity="0.85"/>
      <rect x="28" y="96" width="52" height="124" fill="{secondary}"/>
      <rect x="92" y="64" width="60" height="156" fill="#2B5876"/>
      <rect x="164" y="42" width="58" height="178" fill="{primary}"/>
      <rect x="234" y="82" width="54" height="138" fill="{secondary}"/>
      <rect x="298" y="108" width="42" height="112" fill="#2B5876"/>
      <g fill="{accent}">
        <rect x="40" y="114" width="10" height="12"/><rect x="58" y="114" width="10" height="12"/><rect x="40" y="140" width="10" height="12"/>
        <rect x="106" y="82" width="12" height="14"/><rect x="128" y="82" width="12" height="14"/><rect x="106" y="110" width="12" height="14"/>
        <rect x="178" y="62" width="12" height="14"/><rect x="198" y="62" width="12" height="14"/><rect x="178" y="92" width="12" height="14"/><rect x="198" y="122" width="12" height="14"/>
        <rect x="248" y="100" width="10" height="12"/><rect x="266" y="100" width="10" height="12"/>
      </g>
    </svg>`
  },
  {
    id: 'laboratory',
    name: 'Curious Inventor’s Lab',
    category: 'Laboratories',
    genres: ['scifi', 'time-travel', 'school-adventures', 'scifi-thriller'],
    keywords: ['lab', 'science', 'invention', 'experiment', 'potion', 'machine', 'clock', 'reactor'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bubbling inventor laboratory">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <rect x="30" y="168" width="300" height="18" rx="6" fill="#6F4E37"/>
      <path d="M98,66 L122,66 L122,98 L148,164 L72,164 L98,98 Z" fill="{snow}" opacity="0.9"/>
      <path d="M80,136 L140,136 L148,164 L72,164 Z" fill="{primary}"/>
      <rect x="182" y="74" width="34" height="90" rx="17" fill="{snow}" opacity="0.88"/>
      <rect x="186" y="114" width="26" height="46" rx="13" fill="{secondary}"/>
      <circle cx="268" cy="128" r="34" fill="{snow}" opacity="0.88"/>
      <path d="M236,134 A34,34 0 0,0 300,134 Z" fill="{accent}"/>
      <circle cx="110" cy="52" r="6" fill="{accent}"/><circle cx="124" cy="36" r="4" fill="{snow}"/><circle cx="200" cy="54" r="5" fill="{accent}"/>
    </svg>`
  },
  {
    id: 'magical-portal',
    name: 'Swirling Story Portal',
    category: 'Magical Portals',
    genres: ['time-travel', 'fantasy', 'magical-realism'],
    keywords: ['portal', 'door', 'mirror', 'gateway', 'time', 'dimension', 'swirl', 'key'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glowing magical portal gateway">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <path d="M108,200 L108,96 A72,72 0 0,1 252,96 L252,200 Z" fill="#4A3228" stroke="{accent}" stroke-width="6"/>
      <ellipse cx="180" cy="122" rx="52" ry="66" fill="{primary}"/>
      <ellipse cx="180" cy="122" rx="36" ry="48" fill="{secondary}"/>
      <ellipse cx="180" cy="122" rx="18" ry="26" fill="{accent}"/>
      <circle cx="180" cy="122" r="8" fill="{snow}"/>
      <circle cx="72" cy="64" r="3" fill="{accent}"/><circle cx="290" cy="74" r="4" fill="{accent}"/><circle cx="84" cy="164" r="2.5" fill="{snow}"/>
    </svg>`
  },
  {
    id: 'treasure-chest',
    name: 'Sparkling Treasure Chest',
    category: 'Treasure Chests',
    genres: ['adventure', 'mystery', 'fairy-tales'],
    keywords: ['treasure', 'chest', 'gold', 'map', 'jewel', 'heirloom', 'lock', 'box'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open glowing treasure chest">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <circle cx="180" cy="106" r="70" fill="{accent}" opacity="0.22"/>
      <path d="M96,104 C96,60 264,60 264,104 Z" fill="{primary}" stroke="{accent}" stroke-width="5"/>
      <rect x="92" y="108" width="176" height="72" rx="8" fill="#6F4E37" stroke="{accent}" stroke-width="5"/>
      <circle cx="132" cy="108" r="10" fill="{accent}"/><circle cx="164" cy="104" r="12" fill="{accent}"/><circle cx="198" cy="106" r="11" fill="{accent}"/><circle cx="228" cy="108" r="9" fill="{accent}"/>
      <rect x="166" y="108" width="28" height="34" rx="6" fill="{accent}"/>
      <circle cx="180" cy="124" r="5" fill="#4A3228"/>
    </svg>`
  },
  {
    id: 'fantasy-creature',
    name: 'Stardust Unicorn & Sprite',
    category: 'Fantasy Creatures',
    genres: ['fantasy', 'fairy-tales', 'bedtime-stories', 'fantasy-romance'],
    keywords: ['unicorn', 'griffin', 'phoenix', 'fairy', 'sprite', 'creature', 'magic', 'star'],
    markup: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Magical stardust unicorn">
      <rect width="360" height="220" rx="14" fill="{sky}"/>
      <path d="M0,174 Q180,152 360,174 L360,220 L0,220 Z" fill="{secondary}" opacity="0.75"/>
      <ellipse cx="174" cy="144" rx="46" ry="26" fill="{snow}"/>
      <rect x="138" y="156" width="12" height="32" rx="6" fill="{snow}"/><rect x="196" y="156" width="12" height="32" rx="6" fill="{snow}"/>
      <path d="M188,128 L208,84 L236,92 L212,140 Z" fill="{snow}"/>
      <path d="M196,82 C178,76 172,102 186,120" fill="none" stroke="{primary}" stroke-width="10" stroke-linecap="round"/>
      <polygon points="218,84 242,46 226,88" fill="{accent}"/>
      <circle cx="220" cy="92" r="3.5" fill="#131B2E"/>
      <circle cx="104" cy="64" r="3" fill="{accent}"/><circle cx="282" cy="58" r="4" fill="{accent}"/><circle cx="294" cy="112" r="3" fill="{snow}"/>
    </svg>`
  }
];
