import { injectable } from "inversify";
import { Request, Response } from "express";
import asyncHandler from "../middleware/asyncHandler";

@injectable()
export class ProtectedController {
  getData = asyncHandler(async (req: Request, res: Response) => {
    const data = [
      {
        name: "John Doe",
        post: "Why I hate my life as a dev? Because my code works only when I’m not looking at it.",
      },
      {
        name: "Jane Smith",
        post: "Spent 6 hours fixing a bug. It was a missing semicolon. I now trust no one, including myself.",
      },
      {
        name: "Alex Johnson",
        post: "My favorite feature is the one I accidentally removed and now everyone depends on.",
      },
      {
        name: "Priya Verma",
        post: "They said ‘just a small change’. I laughed, cried, and opened 14 new files.",
      },
      {
        name: "Michael Brown",
        post: "I don’t always test my code, but when I do, it’s in production.",
      },
      {
        name: "Sara Lee",
        post: "The bug disappeared when I added console.log. Debugging is basically summoning spirits.",
      },
      {
        name: "Daniel Kim",
        post: "My code is clean. Until I touch it again.",
      },
      {
        name: "Ananya Gupta",
        post: "Refactored the codebase. Nothing works, but at least it’s prettier now.",
      },
      {
        name: "Chris Wilson",
        post: "Stack Overflow knows me better than my teammates do.",
      },
      {
        name: "Rahul Mehta",
        post: "I became a developer because I love solving problems. Now I create them professionally.",
      },
      {
        name: "Emma Taylor",
        post: "Deadline is tomorrow, confidence is zero, caffeine level is critical.",
      },
      {
        name: "Kevin Martinez",
        post: "My code review comment was ‘LGTM’. I did not look. No one ever does.",
      },
      {
        name: "Neha Sharma",
        post: "Production is the best testing environment because users are very honest.",
      },
      {
        name: "Tom Anderson",
        post: "The app works on my machine. Therefore, the machine is now in production.",
      },
      {
        name: "Fatima Khan",
        post: "I fixed the bug by restarting my laptop. Senior developer energy.",
      },
    ];

    res.status(200).json({ data });
  });
}
