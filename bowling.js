const getFrames = (rolls) => {
  const frames = [];

  for (let i = 0; i < rolls.length; i++) {
    const roll = rolls[i];
    if (
      !frames.length ||
      (frames[frames.length - 1].length === 2 && frames.length < 10) ||
      (frames[frames.length - 1][0] === 10 && frames.length < 10)
    ) {
      frames.push([]);
    }
    frames[frames.length - 1].push(roll);
  }

  return frames;
};

const score = (rolls) => {
  const frames = getFrames(rolls);
  let score = 0;

  for (let i = 0; i < frames.length; i++) {
    const currentFrame = frames[i];
    const frameSum = currentFrame.reduce((a, b) => a + b);
    score += frameSum;
    const nextFrame = frames[i + 1] || [];
    if (currentFrame.length === 1) {
      const oneAfter = (frames[i + 2] || [0])[0];

      const nextTwoRolls = [nextFrame[0] || 0, nextFrame[1] || oneAfter];
      score += nextTwoRolls.reduce((a, b) => a + b);
    } else if (frameSum === 10) {
      score += nextFrame[0] || 0;
    }
    console.log(score);
  }

  return score;
};

module.exports = { score };
