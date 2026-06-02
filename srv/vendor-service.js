module.exports = srv => {

  srv.on('getAgentCard', () => {
    return {
      name: 'VendorAgent',
      skills: 'vendor_lookup'
    }
  })

  srv.on('lookupVendor', () => {
    return {
      vendorName: 'ABC Supplies',
      active: true,
      blocked: false
    }
  })

}