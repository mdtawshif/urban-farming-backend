async function getVendor(userId) {
  const vendor = await prisma.vendorProfile.findUnique({
    where: { userId }
  });

  if (!vendor) {
    throw new ApiError('Vendor profile not found', 404);
  }

  return vendor;
}