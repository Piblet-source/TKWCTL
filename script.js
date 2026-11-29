/**
 * The Knight Who Came Too Late - Interactive Story
 * Vanilla JS implementation with state management
 */

// ========================================
// STORY DATA
// ========================================
const scenes = {
  // SCENE 1: The King's Summons
  start: {
    id: 'start',
    paragraphs: [
      'Once upon a time, in a kingdom far beyond the mountains, there lived a beautiful princess named Elara. She was the only daughter of King Aldric, ruler of the Kingdom of Eldoria.',
      'One unfortunate night, a gigantic black dragon descended upon the kingdom. With its enormous wings, burning breath, and terrifying roar, it destroyed villages and spread fear throughout the land. Before anyone could stop it, the dragon kidnapped Princess Elara and carried her away to its towering fortress beyond the Dark Mountains.',
      'Heartbroken and furious, the king summoned his bravest knight, Sir Cedric.',
      '"Brave knight," the king commanded, "I ask you to rescue my beloved daughter from the dragon\'s tower. Bring her safely home, and as a reward, you shall have her hand in marriage. You will become the future prince of this kingdom!"'
    ],
    choices: [
      { text: 'Accept proudly: "I shall not fail you, Your Majesty!"', next: 'journey_rushed', pathEffect: 'neutral', label: 'Accept the mission' },
      { text: 'Ask for time: "May I gather supplies and prepare properly first?"', next: 'journey_prepared', pathEffect: 'neutral', label: 'Prepare first' },
      { text: 'Negotiate: "What if I don\'t want to marry the princess?"', next: 'secret_path', pathEffect: 'secret', label: 'Question the reward' }
    ]
  },

  // SCENE 2A: Journey - Rushed
  journey_rushed: {
    id: 'journey_rushed',
    paragraphs: [
      'Sir Cedric knelt before the king and accepted the mission without hesitation. "I shall not fail you, Your Majesty. I will bring the princess home, no matter what dangers lie ahead."',
      'And so, the knight began his journey alone — immediately, without rest or preparation.',
      'His expedition was filled with danger. He crossed dark forests inhabited by bloodthirsty goblins, climbed frozen mountains guarded by enormous beasts, and traveled through cursed swamps filled with poisonous creatures.',
      'Along the way, he fought countless monsters. His sword became chipped, his armor was covered in scratches, and his body grew weary. Yet he refused to give up. Every step brought him closer to the princess.',
      'After many days of exhausting travel, Sir Cedric finally reached the Dark Mountains. There, standing above the clouds, was the enormous tower where the dragon supposedly kept Princess Elara.',
      'He drew his sword, gathered his remaining strength, and charged inside. "PRINCESS! I\'VE COME TO RESCUE YOU!" he shouted.'
    ],
    choices: [
      { text: 'Charge up the stairs recklessly, adrenaline driving you', next: 'tower_climax_rushed', pathEffect: 'bad', label: 'Charge in recklessly' },
      { text: 'Catch your breath first, then proceed carefully', next: 'tower_climax_rested', pathEffect: 'good', label: 'Rest and proceed' }
    ]
  },

  // SCENE 2B: Journey - Prepared
  journey_prepared: {
    id: 'journey_prepared',
    paragraphs: [
      'Sir Cedric bowed respectfully. "May I gather supplies and prepare properly first, Your Majesty? A rushed knight serves no one."',
      'The king nodded, impressed by the knight\'s wisdom. "Take what you need. My daughter\'s safety is worth any delay."',
      'Cedric spent three days preparing: he sharpened his sword until it could split a falling hair, reinforced his armor with dwarf-crafted steel, stocked healing salves and provisions, and studied maps of the Dark Mountains.',
      'When he finally departed, he moved with purpose rather than desperation. The goblins in the dark forests fell before his prepared strikes. The beasts on the frozen mountains were avoided through careful pathfinding. The poisonous creatures of the cursed swamps were bypassed using known safe routes.',
      'After many days of measured travel, Sir Cedric reached the Dark Mountains in far better condition than he would have otherwise. The enormous tower loomed above the clouds.',
      'He drew his sword, centered his breathing, and entered the tower. "PRINCESS! I\'VE COME TO RESCUE YOU!" he called out.'
    ],
    choices: [
      { text: 'Charge up the stairs — you\'re ready for anything', next: 'tower_climax_prepared', pathEffect: 'good', label: 'Charge in confidently' },
      { text: 'Scout the tower first — wisdom over bravado', next: 'tower_scout', pathEffect: 'secret', label: 'Scout first' }
    ]
  },

  // SCENE 2C: Secret Path - Negotiated
  secret_path: {
    id: 'secret_path',
    paragraphs: [
      'The king\'s eyebrows rose. "Excuse me?"',
      'Sir Cedric stood tall. "Your Majesty, I will rescue your daughter because it is the right thing to do. But I will not be bargained like cattle. If she wishes to marry me afterward, that is her choice — not a condition of my service."',
      'The king was silent for a long moment. Then, surprisingly, he laughed. "A knight with a spine. Very well, Sir Cedric. Rescue my daughter. Her hand is hers to give."',
      'And so the knight began his journey — not for a crown, not for a bride, but for honor alone.',
      'His path was strange. Without the weight of expectation, he moved differently. He helped villagers along the way. He spoke to the goblins and learned their grievances. He befriended a mountain hermit who knew secret paths.',
      'When he reached the Dark Mountains, he didn\'t charge the tower. He watched. He waited. He learned.'
    ],
    choices: [
      { text: 'Enter the tower openly — announce yourself', next: 'tower_secret_open', pathEffect: 'secret', label: 'Enter openly' },
      { text: 'Find another way in — stealth over glory', next: 'tower_secret_stealth', pathEffect: 'secret', label: 'Enter quietly' }
    ]
  },

  // SCENE 3A: Tower Climax - Rushed + Reckless → BAD
  tower_climax_rushed: {
    id: 'tower_climax_rushed',
    paragraphs: [
      'Exhaustion clouded his judgment. Cedric charged up the endless spiral staircase, lungs burning, legs screaming.',
      'He burst into the top chamber — and froze.',
      'At the top of the tower lay the enormous black dragon, defeated and motionless. Its wings were torn, its scales were shattered, and its enormous head rested against the stone floor.',
      'And beside it stood Princess Elara. She was holding a sword in one hand, a shield in the other, and had only a few scratches on her face.',
      'Sir Cedric stood frozen. "Your Highness...?"',
      'The princess turned around. "Oh! You\'re finally here!"',
      'The knight stared at the defeated dragon, then at the princess. "W-Wait... Did you defeat the dragon?"',
      '"Of course!" she replied casually. "It was quite troublesome, actually. It wouldn\'t stop talking about how powerful it was."',
      '"But... I traveled across the mountains! I fought goblins, trolls, giant spiders, and even a three-headed beast just to rescue you!"',
      'Princess Elara tilted her head. "That\'s wonderful! I hope you didn\'t get hurt."',
      'Cedric looked at his battered armor and exhausted body. "A little..."',
      'Something inside him cracked. Not his body — his pride. He had come so far, suffered so much, for a rescue that wasn\'t needed. The princess didn\'t need saving. She never did.',
      '"Well," she said, noticing his expression, "you came all this way. I suppose I should thank you."',
      'But the words tasted like ash. The king\'s promise rang in his ears: <em>"Whoever rescues her shall marry her."</em> But there was no rescue. Only a tired man watching a woman who had saved herself.'
    ],
    choices: [
      { text: 'Accept the thanks and the marriage — duty demands it', next: 'ending_bad', pathEffect: 'bad', label: 'Accept dutifully' },
      { text: 'Walk away — you cannot stay where you\'re not needed', next: 'ending_bad_leave', pathEffect: 'bad', label: 'Leave in shame' }
    ]
  },

  // SCENE 3B: Tower Climax - Rushed + Rested → GOOD
  tower_climax_rested: {
    id: 'tower_climax_rested',
    paragraphs: [
      'Cedric leaned against the cool stone, letting his breathing steady. The exhaustion remained, but his mind cleared.',
      'He climbed the spiral staircase at a measured pace, conserving strength.',
      'He reached the top chamber — and froze.',
      'At the top of the tower lay the enormous black dragon, defeated and motionless. Its wings were torn, its scales were shattered, and its enormous head rested against the stone floor.',
      'And beside it stood Princess Elara. She was holding a sword in one hand, a shield in the other, and had only a few scratches on her face.',
      'Sir Cedric blinked. "Your Highness...?"',
      'The princess turned around, grinning. "Oh! You\'re finally here!"',
      'The knight stared at the defeated dragon, then at the princess. "W-Wait... Did you defeat the dragon?"',
      '"Of course!" she replied casually. "It was quite troublesome, actually. It wouldn\'t stop talking about how powerful it was."',
      '"But... I traveled across the mountains! I fought goblins, trolls, giant spiders, and even a three-headed beast just to rescue you!"',
      'Princess Elara tilted her head. "That\'s wonderful! I hope you didn\'t get hurt."',
      'Cedric looked at his battered armor. "A little..."',
      'Then he smiled — a genuine, tired smile. "You\'re incredible."',
      'The princess laughed, surprised. "Excuse me?"',
      '"You heard me. You defeated a dragon alone. That\'s... that\'s the most impressive thing I\'ve ever heard."',
      'She studied him, something new in her eyes. "You\'re not... disappointed?"',
      '"Disappointed? Why would I be? You\'re alive. You\'re strong. You don\'t need me to save you." He bowed, wincing slightly. "But if you\'ll have me, I\'d like to stay anyway. Not as a rescuer. As a partner."'
    ],
    choices: [
      { text: '"A partner? I think I\'d like that."', next: 'ending_good', pathEffect: 'good', label: 'Accept partnership' }
    ]
  },

  // SCENE 3C: Tower Climax - Prepared + Charge → GOOD
  tower_climax_prepared: {
    id: 'tower_climax_prepared',
    paragraphs: [
      'Cedric\'s preparation served him well. He climbed the spiral staircase with steady breath, sword ready, mind sharp.',
      'He reached the top chamber — and froze.',
      'At the top of the tower lay the enormous black dragon, defeated and motionless. Its wings were torn, its scales were shattered, and its enormous head rested against the stone floor.',
      'And beside it stood Princess Elara. She was holding a sword in one hand, a shield in the other, and had only a few scratches on her face.',
      'Sir Cedric lowered his sword slowly. "Your Highness...?"',
      'The princess turned around, grinning. "Oh! You\'re finally here!"',
      'The knight stared at the defeated dragon, then at the princess. "W-Wait... Did you defeat the dragon?"',
      '"Of course!" she replied casually. "It was quite troublesome, actually. It wouldn\'t stop talking about how powerful it was."',
      'Cedric let out a genuine laugh. "Of course you did." He sheathed his sword. "I traveled across mountains, fought through forests and swamps, prepared for weeks — and you handled it in an afternoon."',
      'Princess Elara tilted her head. "That\'s wonderful! I hope you didn\'t get hurt."',
      '"Only my pride," he admitted, "and even that\'s not hurt. Just... surprised. Impressed."',
      'She studied him. "You\'re not angry? That I didn\'t need saving?"',
      '"Why would I be angry that you\'re capable? I came to make sure you were safe. You\'re more than safe — you\'re formidable." He smiled. "The king promised my hand in marriage to your rescuer. Since that\'s you... does that mean I need to ask <em>your</em> permission to court you?"',
      'The princess laughed, bright and genuine. "I think you already have it."'
    ],
    choices: [
      { text: '"Then let\'s go home. Together."', next: 'ending_good', pathEffect: 'good', label: 'Go home together' }
    ]
  },

  // SCENE 3D: Tower Climax - Prepared + Scout → SECRET
  tower_scout: {
    id: 'tower_scout',
    paragraphs: [
      'Cedric didn\'t charge. He circled the tower base, finding a narrow servant\'s entrance, long disused.',
      'Inside, he moved like a shadow. He found the dragon\'s lair first — enormous, filled with gold and bones. But the dragon was gone.',
      'He tracked the battle signs: scorch marks, shattered stone, a trail of black ichor leading up the stairs.',
      'He reached the top chamber quietly, peering through a cracked doorway.',
      'At the top of the tower lay the enormous black dragon, defeated and motionless. Its wings were torn, its scales were shattered.',
      'And beside it stood Princess Elara. She was holding a sword in one hand, a shield in the other, cleaning her blade with a rag.',
      'She didn\'t look like a rescued princess. She looked like a warrior.',
      'Cedric stepped through the doorway. "Impressive technique. That strike at the wing joint — was that the killing blow?"',
      'Elara didn\'t startle. She turned, assessed him, and smiled. "Perceptive. The throat was the killing blow. The wing was to ground it."',
      '"May I ask how you knew the throat was vulnerable?"',
      '"I asked it. Between screams." She wiped her sword clean. "Dragons are arrogant. They love to explain their weaknesses while threatening you."',
      'Cedric approached, genuinely curious. "I\'ve fought many beasts. Never a dragon. Teach me?"',
      'Elara raised an eyebrow. "Teach you? You\'re a knight. Shouldn\'t you be teaching me?"',
      '"Knights learn from masters. You just soloed a dragon. That makes you the master."',
      'She studied him for a long moment. Then she laughed. "You\'re strange. Most men would be demanding their reward by now."',
      '"What reward?"',
      '"The king\'s promise. Marriage. The crown."',
      'Cedric shook his head. "I didn\'t come for a crown. I came because a dragon kidnapped a princess. Turns out the princess didn\'t need saving. But I\'d still like to learn from her."'
    ],
    choices: [
      { text: '"Then come with me. The world has more dragons."', next: 'ending_secret', pathEffect: 'secret', label: 'Adventure together' }
    ]
  },

  // SCENE 3E: Secret Path - Open → SECRET
  tower_secret_open: {
    id: 'tower_secret_open',
    paragraphs: [
      'Cedric entered the tower openly, no stealth, no charge. Just a man walking through the front door.',
      'He found the dragon\'s corpse in the throne room. Then he climbed.',
      'At the top, Princess Elara stood over the dragon, wiping her sword.',
      'She looked at him. "You\'re not what I expected."',
      '"And you\'re not what the stories said."',
      'They stared at each other — two warriors in a dead dragon\'s tower.',
      '"The king sent you for me."',
      '"He did. I told him I didn\'t want a reward."',
      'Elara laughed. "Then why are you here?"',
      '"Because a dragon kidnapped a princess. That\'s wrong. Regardless of reward."',
      'She sheathed her sword. "You\'re either very noble or very foolish."',
      '"Why not both?"',
      'She grinned. "I like that. I\'m Elara, by the way. Dragon slayer. Princess. In that order."',
      '"Cedric. Knight. Dragon slayer... apprentice?"',
      '"Apprentice? You want to learn?"',
      '"You just killed a dragon alone. I\'ve killed zero dragons alone. The math is clear."'
    ],
    choices: [
      { text: '"Teach me. And I\'ll teach you what I know."', next: 'ending_secret', pathEffect: 'secret', label: 'Become partners' }
    ]
  },

  // SCENE 3F: Secret Path - Stealth → SECRET
  tower_secret_stealth: {
    id: 'tower_secret_stealth',
    paragraphs: [
      'Cedric moved like a ghost through the servant passages. He had no desire for glory — only to see the truth.',
      'He watched from the shadows as Princess Elara delivered the final blow to the dragon, a precise strike to the throat.',
      'She didn\'t cheer. She didn\'t pose. She simply cleaned her blade and began checking the dragon\'s hoard for survivors.',
      'A princess who checked for survivors.',
      'Cedric stepped from the shadows. "Missed one."',
      'Elara didn\'t jump. She turned, sword ready, then lowered it. "You move quietly."',
      '"Habit. You fight efficiently."',
      '"Necessity." She studied him. "Who are you?"',
      '"A knight. Sent to rescue you."',
      '"I see. And the reward?"',
      '"I refused it."',
      'Elara\'s eyes narrowed. "You refused a crown and a bride?"',
      '"I don\'t want a crown. I don\'t want a bride who\'s given as a prize. I wanted to know if you were alive. You are."',
      'She smiled — a real one. "And now?"',
      '"Now... I think I\'d like to see what else is out there. If you\'ll have company."',
      'Elara sheathed her sword. "Company. Not a rescuer. Not a husband. Company."',
      '"Exactly."'
    ],
    choices: [
      { text: '"Then let\'s go. There\'s a whole world past these mountains."', next: 'ending_secret', pathEffect: 'secret', label: 'Leave together' }
    ]
  },

  // ENDINGS
  ending_good: {
    id: 'ending_good',
    type: 'ending',
    endingType: 'good',
    title: 'The Good Ending',
    icon: '🌟',
    paragraphs: [
      'And so, the two returned to the kingdom together. The king was overjoyed to see his daughter alive and well, although he was rather confused when he learned that the princess had already defeated the dragon before the knight arrived.',
      'Nevertheless, he honored his promise — though the arrangement was rather different than expected.',
      'A grand wedding was held, and Sir Cedric married Princess Elara. The kingdom celebrated for seven days and seven nights.',
      'As for the knight, he eventually became king. And Princess Elara?',
      'She continued slaying monsters, hunting dragons, and protecting the kingdom, while her husband occasionally accompanied her on adventures — and always, always made sure the royal kitchen packed extra sandwiches.',
      'And they lived happily ever after.',
      'Well... at least until the next dragon showed up.'
    ]
  },

  ending_bad: {
    id: 'ending_bad',
    type: 'ending',
    endingType: 'bad',
    title: 'The Bad Ending',
    icon: '💀',
    paragraphs: [
      'Cedric accepted the thanks. He accepted the marriage. He accepted the crown.',
      'But something had broken inside him that day in the tower.',
      'He ruled competently. The kingdom prospered. The queen — Elara — continued her adventures, returning with trophies and tales while he managed the realm from his throne.',
      'At feasts, bards sang of "The Knight Who Rescued the Princess." Cedric would smile and raise his cup, and no one saw the bitterness behind his eyes.',
      'Because the truth was simple: he hadn\'t rescued her. She had rescued herself. And every song, every toast, every whispered "there goes the hero" was a lie he had agreed to live.',
      'Elara tried, sometimes. She\'d come to him bruised and bleeding from some new beast, grinning with victory, and say, "Come with me next time."',
      'And he\'d say, "Someone has to rule the kingdom," and watch her leave alone.',
      'He became a good king. A fair king. A respected king.',
      'But in the quiet hours before dawn, he would sit by the window and wonder: what if he had walked away? What if he had been honest?',
      'The kingdom never knew their king drank his wine alone, haunted by a rescue that never happened.'
    ]
  },

  ending_bad_leave: {
    id: 'ending_bad_leave',
    type: 'ending',
    endingType: 'bad',
    title: 'The Bad Ending',
    icon: '💀',
    paragraphs: [
      'Cedric couldn\'t do it. He couldn\'t stay.',
      '"I... I can\'t," he said, his voice rough. "You don\'t need me. You never did."',
      'Elara\'s expression softened. "Cedric—"',
      '"No. I came to rescue a princess. I found a warrior. There\'s no place for me here."',
      'He turned and walked down the spiral staircase, out of the tower, away from the Dark Mountains.',
      'He returned to the kingdom alone. The king asked where the princess was. Cedric said, "She was already free. The dragon was dead when I arrived."',
      'The king frowned. "But the promise—"',
      '"Was for a rescue that never happened, Your Majesty."',
      'Cedric refused the marriage. Refused the crown. He took his battered armor and went to the borderlands, where monsters still roamed.',
      'He became a wanderer. A sellsword. A drunk in taverns who would slur, "I once walked into a dragon\'s tower. The princess had already killed it."',
      'No one believed him. Why would they? The official story — the king\'s story — was that Sir Cedric had slain the beast and claimed his bride.',
      'Cedric never corrected them. He just drank, and remembered the look on Elara\'s face when he walked away.',
      'Sometimes, travelers would speak of a woman in silver armor, riding alone through dangerous lands, slaying every monster in her path.',
      'Cedric would order another drink, and pretend the ache in his chest was just old wounds.'
    ]
  },

  ending_secret: {
    id: 'ending_secret',
    type: 'ending',
    endingType: 'secret',
    title: 'The Secret Ending',
    icon: '✨',
    paragraphs: [
      'No wedding. No crown. No throne.',
      'Instead: two figures riding out of the Dark Mountains at dawn, silver armor and practical leather, matching swords at their hips.',
      'The king watched from his balcony, confused but strangely proud. His daughter — the princess — was not beside a husband. She was beside an equal.',
      'They became known across the realms as "The Dragon Slayers." Not "The Knight and the Princess." Not "The King and Queen." Just two warriors who appeared wherever monsters threatened the innocent.',
      'Villages whispered that the princess had rejected the crown for a sword. That the knight had rejected the throne for a partner.',
      'Bards struggled to write songs about them. There was no romance to sing of — no rescue, no marriage, no happily-ever-after in the traditional sense.',
      'Just two people who chose each other, every day, over every crown in the world.',
      'They fought wyverns in the northern wastes. They hunted krakens in the southern seas. They faced a phoenix in the eastern deserts and a lich in the western ruins.',
      'And when they were old, and their swords were hung on a cabin wall instead of at their hips, travelers would still find them on the porch — arguing about who had killed more dragons.',
      '"Thirty-seven," the woman would say.',
      '"Thirty-eight," the man would counter. "You forgot the swamp wyrm."',
      '"That was <em>your</em> kill."',
      '"Was not."',
      '"Was too."',
      'And they would laugh, these two legends, content in a way no crown could ever provide.',
      'The kingdom of Eldoria prospered under a regent, its people safe because two fools once chose freedom over duty.',
      'Some say that\'s the truest happily-ever-after of all.'
    ]
  }
};

// ========================================
// MUSIC SYSTEM (Web Audio API - Procedural Medieval Music)
// ========================================
const music = {
  audioContext: null,
  masterGain: null,
  isPlaying: false,
  currentMelody: null,
  melodyInterval: null,

  // Medieval mode scales (Dorian, Mixolydian) - frequencies for A4 = 440Hz
  notes: {
    // Dorian mode (D): D E F G A B C D
    D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94, C4: 261.63, D4: 293.66,
    // Higher octave
    E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88, C5: 523.25, D5: 587.33
  },

  // Melody patterns - each is [note, duration in beats]
  melodies: {
    main: [
      ['D4', 1], ['F4', 0.5], ['G4', 0.5], ['A4', 1], ['G4', 0.5], ['F4', 0.5], ['D4', 1], ['A3', 1],
      ['D4', 1], ['F4', 0.5], ['G4', 0.5], ['A4', 1], ['G4', 0.5], ['F4', 0.5], ['E4', 1], ['D4', 1],
      ['A3', 1], ['C4', 0.5], ['D4', 0.5], ['F4', 1], ['E4', 0.5], ['D4', 0.5], ['C4', 1], ['A3', 1],
      ['G3', 1], ['B3', 0.5], ['C4', 0.5], ['D4', 1], ['C4', 0.5], ['B3', 0.5], ['A3', 1], ['G3', 1]
    ],
    tense: [
      ['D4', 0.5], ['D4', 0.5], ['D4', 0.5], ['D4', 0.5], ['F4', 0.5], ['F4', 0.5], ['G4', 0.5], ['G4', 0.5],
      ['A4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F4', 0.5], ['D4', 1], ['A3', 1],
      ['D4', 0.5], ['D4', 0.5], ['D4', 0.5], ['D4', 0.5], ['F4', 0.5], ['F4', 0.5], ['G4', 0.5], ['G4', 0.5],
      ['Bb4', 0.5], ['Bb4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F4', 1], ['D4', 1]
    ],
    victory: [
      ['D4', 0.5], ['F4', 0.5], ['A4', 0.5], ['D5', 1], ['C5', 0.5], ['B4', 0.5], ['A4', 1], ['F4', 0.5], ['D4', 1],
      ['D4', 0.5], ['F4', 0.5], ['A4', 0.5], ['D5', 1], ['C5', 0.5], ['B4', 0.5], ['A4', 1], ['F4', 0.5], ['D4', 1],
      ['A3', 0.5], ['C4', 0.5], ['E4', 0.5], ['A4', 1], ['G4', 0.5], ['F4', 0.5], ['E4', 1], ['D4', 1]
    ],
    sad: [
      ['D4', 1], ['C4', 1], ['A3', 1], ['G3', 1],
      ['F3', 1], ['G3', 1], ['A3', 1], ['B3', 1],
      ['C4', 1], ['A3', 1], ['G3', 1], ['F3', 1],
      ['D3', 2], ['G3', 1], ['F3', 1], ['D3', 2]
    ],
    mysterious: [
      ['D4', 0.5], ['F4', 0.5], ['G4', 0.5], ['A4', 0.5], ['C5', 0.5], ['Bb4', 0.5], ['A4', 0.5], ['G4', 0.5],
      ['F4', 0.5], ['E4', 0.5], ['D4', 0.5], ['C4', 0.5], ['B3', 0.5], ['A3', 0.5], ['G3', 1], ['D3', 1]
    ]
  },

  init() {
    if (this.audioContext) return;

    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    this.masterGain = this.audioContext.createGain();
    this.masterGain.gain.value = 0.15; // Low volume for background
    this.masterGain.connect(this.audioContext.destination);

    // Resume context on user interaction (browser policy)
    document.addEventListener('click', () => this.resumeContext(), { once: true });
    document.addEventListener('keydown', () => this.resumeContext(), { once: true });
  },

  resumeContext() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  },

  playNote(freq, duration, startTime, type = 'triangle') {
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.type = type;
    osc.frequency.value = freq;

    // Medieval lute-like envelope
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.3, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration);
  },

  playChord(freqs, duration, startTime) {
    freqs.forEach(freq => {
      // Slightly detune for richness
      this.playNote(freq * 0.998, duration, startTime, 'sine');
      this.playNote(freq * 1.002, duration, startTime, 'triangle');
    });
  },

  playMelody(melodyName, isLoop = false) {
    if (!isLoop && this.isPlaying && this.currentMelody === melodyName) return;

    if (!isLoop) {
      this.stopMelody();
      this.currentMelody = melodyName;
      this.isPlaying = true;
    }

    const melody = this.melodies[melodyName] || this.melodies.main;
    const bpm = melodyName === 'tense' ? 100 : 80;
    const beatDuration = 60 / bpm; // seconds per beat

    let currentTime = this.audioContext.currentTime + 0.1;
    let totalDuration = 0;

    melody.forEach(([note, beats], noteIndex) => {
      const freq = this.notes[note];
      const duration = beats * beatDuration;
      totalDuration += duration;

      if (freq) {
        this.playNote(freq, duration * 0.9, currentTime, 'triangle');

        // Occasionally add a drone note (root)
        if (noteIndex % 4 === 0) {
          this.playNote(this.notes.D3, duration * 2, currentTime, 'sine');
        }
      }

      currentTime += duration;
    });

    if (this.melodyInterval) clearTimeout(this.melodyInterval);
    this.melodyInterval = setTimeout(() => {
      if (this.isPlaying && this.currentMelody === melodyName) {
        this.playMelody(melodyName, true);
      }
    }, totalDuration * 1000);
  },

  stopMelody() {
    this.isPlaying = false;
    this.currentMelody = null;
    if (this.melodyInterval) {
      clearTimeout(this.melodyInterval);
      this.melodyInterval = null;
    }
  },

  setVolume(volume) {
    if (this.masterGain) {
      this.masterGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  },

  toggle() {
    this.init();

    if (this.isPlaying) {
      this.stopMelody();
      return false;
    } else {
      this.playMelody('main');
      return true;
    }
  },

  // Change music based on scene mood
  setMood(mood) {
    if (!this.isPlaying) return;

    const moodMap = {
      start: 'main',
      journey_rushed: 'tense',
      journey_prepared: 'main',
      secret_path: 'mysterious',
      tower_climax_rushed: 'tense',
      tower_climax_rested: 'main',
      tower_climax_prepared: 'main',
      tower_scout: 'mysterious',
      tower_secret_open: 'mysterious',
      tower_secret_stealth: 'mysterious',
      ending_good: 'victory',
      ending_bad: 'sad',
      ending_bad_leave: 'sad',
      ending_secret: 'victory'
    };

    const melody = moodMap[mood] || 'main';
    if (melody !== this.currentMelody) {
      this.playMelody(melody);
    }
  }
};

// ========================================
// STATE MANAGEMENT
// ========================================
const state = {
  currentScene: 'start',
  choices: [],
  path: 'neutral', // 'good' | 'bad' | 'secret' | 'neutral'
  visitedScenes: new Set(),
  pathHistory: [],
  musicEnabled: false
};

// ========================================
// DOM ELEMENTS
// ========================================
const elements = {
  storyContent: document.getElementById('storyContent'),
  choices: document.getElementById('choices'),
  ending: document.getElementById('ending'),
  restartBtn: document.getElementById('restartBtn'),
  progressBar: document.getElementById('progressBar'),
  progressDots: document.getElementById('progressDots'),
  pathSteps: document.getElementById('pathSteps'),
  pathHistory: document.getElementById('pathHistory'),
  musicToggle: document.getElementById('musicToggle')
};

// ========================================
// UTILITY FUNCTIONS
// ========================================
function createParagraphs(paragraphs) {
  return paragraphs.map((p, i) => {
    const div = document.createElement('div');
    div.className = 'story-paragraph';
    div.innerHTML = p;
    div.style.animationDelay = `${i * 0.1}s`;
    return div;
  });
}

function createChoiceButton(choice, index) {
  const btn = document.createElement('button');
  btn.className = 'choice-btn';
  btn.setAttribute('role', 'button');
  btn.setAttribute('tabindex', '0');
  btn.innerHTML = `
    <span class="choice-number">${index + 1}.</span>
    <span class="choice-text">${choice.text}</span>
  `;
  btn.addEventListener('click', () => makeChoice(choice));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      makeChoice(choice);
    }
  });
  return btn;
}

function getMaxPathLength() {
  function dfs(sceneId) {
    const scene = scenes[sceneId];
    if (!scene || scene.type === 'ending') return 0;
    let max = 0;
    for (const choice of scene.choices) {
      max = Math.max(max, 1 + dfs(choice.next));
    }
    return max;
  }
  return dfs('start');
}

function updateProgress() {
  const pathLength = state.pathHistory.length;
  const totalSteps = getMaxPathLength();
  const progress = totalSteps ? Math.min(pathLength / totalSteps, 1) : 0;

  elements.progressBar.style.transform = `scaleX(${progress})`;

  // Update dots
  elements.progressDots.innerHTML = '';
  for (let i = 0; i < totalSteps; i++) {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    if (i < pathLength) dot.classList.add('completed');
    else if (i === pathLength) dot.classList.add('active');
    elements.progressDots.appendChild(dot);
  }
}

function addToPathHistory(choiceLabel, pathEffect) {
  const step = document.createElement('li');
  step.className = `path-step ${pathEffect}`;
  step.textContent = choiceLabel;
  step.style.animationDelay = `${state.pathHistory.length * 0.1}s`;
  elements.pathSteps.appendChild(step);
  state.pathHistory.push({ label: choiceLabel, effect: pathEffect });
}

function determinePath() {
  const secretCount = state.choices.filter(c => c.pathEffect === 'secret').length;
  const goodCount = state.choices.filter(c => c.pathEffect === 'good').length;
  const badCount = state.choices.filter(c => c.pathEffect === 'bad').length;

  if (secretCount > 0) return 'secret';
  if (badCount > goodCount) return 'bad';
  return 'good';
}

// ========================================
// SCENE RENDERING
// ========================================
function renderScene(sceneId) {
  const scene = scenes[sceneId];
  state.currentScene = sceneId;
  state.visitedScenes.add(sceneId);

  // Update music mood
  if (state.musicEnabled) {
    music.setMood(sceneId);
  }

  // Fade out current content
  elements.storyContent.classList.add('fade-out');

  setTimeout(() => {
    // Clear previous content
    elements.storyContent.innerHTML = '';

    if (scene.type === 'ending') {
      // Endings render into the ending panel only
      renderEnding(scene);
    } else {
      const paragraphs = createParagraphs(scene.paragraphs);
      paragraphs.forEach(p => elements.storyContent.appendChild(p));
      elements.storyContent.classList.remove('fade-out');
      elements.storyContent.classList.add('fade-in');
      renderChoices(scene.choices);
    }

    updateProgress();
    elements.pathHistory.hidden = false;
  }, 300);
}

function renderChoices(choices) {
  elements.choices.innerHTML = '';
  elements.choices.hidden = false;
  elements.ending.hidden = true;

  choices.forEach((choice, index) => {
    const btn = createChoiceButton(choice, index);
    elements.choices.appendChild(btn);
  });
}

function renderEnding(ending) {
  elements.choices.innerHTML = '';
  elements.choices.hidden = true;
  elements.ending.hidden = false;

  elements.ending.className = `ending ${ending.endingType}`;

  const iconEl = elements.ending.querySelector('.ending-icon');
  const titleEl = elements.ending.querySelector('.ending-title');
  const textEl = elements.ending.querySelector('.ending-text');

  iconEl.textContent = ending.icon;
  titleEl.textContent = ending.title;
  textEl.innerHTML = ending.paragraphs.map(p => `<p>${p}</p>`).join('');
}

// ========================================
// CHOICE HANDLING
// ========================================
function makeChoice(choice) {
  // Record choice
  state.choices.push({
    scene: state.currentScene,
    choice: choice.text,
    pathEffect: choice.pathEffect,
    label: choice.label
  });

  addToPathHistory(choice.label, choice.pathEffect);

  // Determine overall path
  state.path = determinePath();

  // Navigate to next scene
  renderScene(choice.next);
}

// ========================================
// RESTART
// ========================================
function restart() {
  // Reset state
  state.currentScene = 'start';
  state.choices = [];
  state.path = 'neutral';
  state.visitedScenes.clear();
  state.pathHistory = [];
  state.musicEnabled = false;

  // Stop music
  music.stopMelody();

  // Reset UI
  elements.pathSteps.innerHTML = '';
  elements.pathHistory.hidden = true;
  elements.ending.hidden = true;
  elements.choices.hidden = false;
  elements.musicToggle.classList.remove('playing');
  elements.musicToggle.setAttribute('aria-pressed', 'false');

  // Start fresh
  renderScene('start');
}

// ========================================
// PARTICLES
// ========================================
function createParticles() {
  const container = document.getElementById('particles');
  const count = window.innerWidth < 768 ? 15 : 30;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 20}s`;
    particle.style.animationDuration = `${15 + Math.random() * 10}s`;
    particle.style.opacity = `${0.2 + Math.random() * 0.3}`;
    container.appendChild(particle);
  }
}

// ========================================
// MUSIC TOGGLE
// ========================================
function toggleMusic() {
  state.musicEnabled = !state.musicEnabled;
  const isPlaying = music.toggle();

  elements.musicToggle.classList.toggle('playing', isPlaying);
  elements.musicToggle.setAttribute('aria-pressed', isPlaying);

  if (!isPlaying) {
    state.musicEnabled = false;
  }
}

// ========================================
// INITIALIZATION
// ========================================
function init() {
  createParticles();
  renderScene('start');
  elements.restartBtn.addEventListener('click', restart);
  elements.musicToggle.addEventListener('click', toggleMusic);
  elements.musicToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMusic();
    }
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}