import prisma from "../config/prisma.js";

export const createExchangeRequest = async (req, res) => {
  try {
    const { receiverId, skillOffered, skillRequested, message } = req.body;

    if (req.user.id === receiverId) {
      return res.status(400).json({ message: "Cannot send an exchange request to yourself" });
    }

    const request = await prisma.exchangeRequest.create({
      data: {
        senderId: req.user.id,
        receiverId,
        skillOffered,
        skillRequested,
        message: message || null,
      },
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyExchangeRequests = async (req, res) => {
  try {
    const requests = await prisma.exchangeRequest.findMany({
      where: {
        OR: [{ senderId: req.user.id }, { receiverId: req.user.id }],
      },
      include: {
        sender: { select: { id: true, name: true, email: true, profileImage: true, rating: true } },
        receiver: { select: { id: true, name: true, email: true, profileImage: true, rating: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateExchangeStatus = async (req, res) => {
  try {
    const { status } = req.body; // 'ACCEPTED', 'REJECTED', 'CANCELLED', 'COMPLETED'
    const request = await prisma.exchangeRequest.findUnique({ where: { id: req.params.id } });

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (["ACCEPTED", "REJECTED"].includes(status) && request.receiverId !== req.user.id) {
      return res.status(403).json({ message: "Only receiver can accept or reject" });
    }

    if (status === "CANCELLED" && request.senderId !== req.user.id) {
      return res.status(403).json({ message: "Only sender can cancel" });
    }

    const updated = await prisma.exchangeRequest.update({
      where: { id: req.params.id },
      data: { status },
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};