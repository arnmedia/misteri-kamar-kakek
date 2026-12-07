export function getCaretakerPortraitMood(state) {
  const { world } = state;
  if (world.endingReached || world.letterCollected) return 'Proud';
  if (world.foundSecretWatch) return 'Amazed';
  if (world.drawerUnlocked || world.tookDeskKey) return 'Relieved';
  if (world.clockWound715) return 'Nostalgic';
  if (world.examinedLockedDrawer) return 'Helpful';
  return 'Thoughtful';
}

export function buildCaretakerResponse(state) {
  const { world } = state;
  world.caretakerTalkCount += 1;

  if (world.letterCollected && world.foundSecretWatch) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Amazed',
      text: "You found Grandfather's silver keepsake watch inside the globe AND unlocked his letter! Read every word—he trusted only you with that orchard deed.",
    };
  }

  if (world.letterCollected) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Proud',
      text: "You hold Grandfather's sealed letter at last. Click the satchel icon if you wish to open it—and remember, his brass globe also hides a small family secret.",
    };
  }

  if (world.drawerUnlocked) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Relieved',
      text: 'The mahogany drawer finally slid open! Take the crimson-sealed letter resting inside before the rain wakes the whole house.',
    };
  }

  if (world.tookDeskKey) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Relieved',
      text: "I saw that ornate brass key glint behind the Merapi painting! Select it in your satchel and use it on the locked mahogany desk drawer.",
    };
  }

  if (world.clockWound715) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Nostalgic',
      text: "Hear that steady chime? Seven-fifteen—the exact hour your grandfather loved. Did you notice the Merapi painting tilt ajar when the pendulum swung?",
    };
  }

  if (world.foundSecretWatch) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Amazed',
      text: "Bless me—you already discovered Grandfather's secret silver watch inside the meridian globe! His desk key is still hidden behind the painting once the clock strikes seven-fifteen.",
    };
  }

  if (world.tookWindingKey && world.readAlmanac) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Encouraging',
      text: "You tucked away the winding key from under the batik rug and read the almanac! Use that key on the tall Grandfather Clock.",
    };
  }

  if (world.tookWindingKey) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Observant',
      text: "Sharp eyes finding that winding crank beneath the rug corner! Check Grandfather's teak bookshelf to learn what time the clock expects.",
    };
  }

  if (world.examinedLockedDrawer && world.tookMagnifier) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Helpful',
      text: "You already tried the locked desk drawer and picked up the brass magnifier. Look low near the curled batik rug corner—Grandfather often dropped small brass keys there.",
    };
  }

  if (world.examinedLockedDrawer) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Helpful',
      text: "The desk drawer won't budge without its ornate key, eh? Search the teak bookshelf for Grandfather's almanac, and inspect the curled corner of the batik rug.",
    };
  }

  if (world.caretakerTalkCount === 1) {
    return {
      speaker: 'Pak Darmo',
      mood: 'Thoughtful',
      text: "Welcome back, Raka. Grandfather Ardi said his desk holds the letter saving our orchard. Start by checking the bookshelf, the curled rug corner, and his desk.",
    };
  }

  return {
    speaker: 'Pak Darmo',
    mood: 'Thoughtful',
    text: 'Take your time, Raka. Every clue in this study connects to seven-fifteen—search the rug corner, read the almanac, and examine the brass globe closely.',
  };
}
