const client = require("../config/openrouter");
const Trip = require("../models/Trip");

const generateTrip = async (req, res) => {
  console.log("generateTrip controller called");
  try {
    const { destination, days, budget, travelers } = req.body;

    const prompt = `
You are an expert travel planner.

Create a ${days}-day travel itinerary for ${destination}.

Budget: ${budget}

Travelers: ${travelers}

Provide the response in this format:

Day 1
Morning:
Afternoon:
Evening:

Day 2
Morning:
Afternoon:
Evening:

Also include:
- Estimated Total Budget
- Best Hotels
- Best Restaurants
- Must Visit Places
- Travel Tips
`;

    const completion = await client.chat.completions.create({
      model: "openrouter/free",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const itinerary = completion.choices[0].message.content;

    const trip = await Trip.create({
      user: req.user.id,
      destination,
      days,
      budget,
      travelers,
      itinerary,
    });
    console.log("AI Response:");
    console.log(completion.choices[0].message.content);

    res.status(201).json({
      success: true,
      message: "Trip generated successfully",
      trip,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  generateTrip,
};