document.addEventListener("DOMContentLoaded", () => {
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const VERSES = [
    {
      ref: "Jeremiah 29:11",
      text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
      reflection: "God’s plans for you are not random or harsh. They are shaped by His peace, His goodness, and His desire to lead you into a hopeful future, even when the present feels uncertain."
    },
    {
      ref: "Psalm 23:1–3",
      text: "The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake.",
      reflection: "The Lord does not rush you; He leads, restores, and settles your heart. Wherever you are, He is already there ahead of you, gently guiding you step by step."
    },
    {
      ref: "1 Corinthians 13:4–8",
      text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up… Charity never faileth.",
      reflection: "Real love is patient, kind, and steady. God calls us to love others with the same grace-filled love He has poured out on us in Christ."
    },
    {
      ref: "Philippians 4:13",
      text: "I can do all things through Christ which strengtheneth me.",
      reflection: "Your strength is not measured by how confident you feel today, but by the faithfulness of Christ who walks with you in every task, conversation, and decision."
    },
    {
      ref: "John 3:16",
      text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
      reflection: "The cross declares once and for all that you are deeply loved. Whatever else is uncertain, God’s love for you in Jesus is settled and secure."
    },
    {
      ref: "Romans 8:28",
      text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
      reflection: "God is able to weave even painful or confusing seasons into His good purposes. Nothing in your story is wasted in His hands."
    },
    {
      ref: "Isaiah 41:10",
      text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
      reflection: "The command not to fear comes with a promise: God Himself is with you, strengthening and holding you when you feel weakest."
    },
    {
      ref: "Psalm 46:1",
      text: "God is our refuge and strength, a very present help in trouble.",
      reflection: "God is not distant in times of trouble. He is close, available, and strong enough to hold what feels too heavy for you."
    }
  ];

  const today = new Date();
  const startOfYear = new Date(today.getFullYear(), 0, 0);
  const diff = today - startOfYear;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const verse = VERSES[(dayOfYear - 1) % VERSES.length];

  const refEl = document.getElementById("verse-reference");
  const textEl = document.getElementById("verse-text");
  const reflEl = document.getElementById("verse-reflection");

  if (refEl) refEl.textContent = verse.ref;
  if (textEl) textEl.textContent = verse.text;
  if (reflEl) reflEl.textContent = verse.reflection;
});
