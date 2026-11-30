import express from "express";
const router = express.Router();
import {
  postRealEstate,
  getOwnerRealEstates,
  getSingleProperty,
  updatePropertyDetails,
  updatePropertyAvailability,
  deleteProperty,
} from "../controllers/ownerPropertyController.js";
import upload from "../middleware/multerImageMiddleware.js";

/**
 * @description Post real estate
 * @route POST /api/owner/real-estate
 */
router.post(
  "/",
  upload.array("realEstateImages", 10),
  postRealEstate
);

/**
 * @description Get Owner's personal real estates
 * @route GET /api/owner/real-estate
 */
router.get("/", getOwnerRealEstates);

/**
 * @description Get single property
 * @route GET /api/owner/real-estate/:slug
 */
router.get("/:slug", getSingleProperty);

/**
 * @description Update Property Details
 * @route PATCH /api/owner/real-estate/update/:slug
 */
router.patch("/update/:slug", updatePropertyDetails);

/**
 * @description Update Property Availability
 * @route PATCH /api/owner/real-estate/availability/:slug
 */
router.patch("/availability/:slug", updatePropertyAvailability);

/**
 * @description Delete Property
 * @route DELETE /api/owner/real-estate/delete/:slug
 */
router.delete("/delete/:slug", deleteProperty);

export default router;
