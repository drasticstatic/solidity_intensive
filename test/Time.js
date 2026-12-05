import { expect } from 'chai';
import { network } from 'hardhat';

const { ethers, networkHelpers } = await network.create();
const { time } = networkHelpers;

// Hardhat 3 runs tests as ES modules, which are strict: declare what the examples assign
let contract

const tokens = (n) => {
  return ethers.parseUnits(n.toString(), 'ether')
}

const ether = tokens

describe('Time Examples', () => {

  describe('Example 1', () => {
    it('demonstrates time restriction with block.timestamp', async () => {

      // Configure time
      let now = await time.latest()

      // console.log(now)
      // ↑ Uncomment this to see the current unix timestamp

      let depositStartTime = now + 1000 // add 1,000 seconds

      let withdrawStartTime = now + 2000 // add 2,000 seconds

      // Deploy contract with time settings
      const Contract = await ethers.getContractFactory('Time1')
      contract = await Contract.deploy(depositStartTime, withdrawStartTime)

      // Try to deposit
      await expect(contract.deposit({ value: ether(1) })).to.be.revert(ethers)

      // Advance time past deposit start time + 1 second
      await time.increaseTo(depositStartTime + 1);

      // Desposit
      await contract.deposit({ value: ether(1) })
      expect(await ethers.provider.getBalance(contract.target)).to.equal(ether(1))

      // Try to withrwaw
      await expect(contract.withdraw()).to.be.revert(ethers)

      // Advance time past withdraw start time + 1 second
      await time.increaseTo(withdrawStartTime + 1);

      // Desposit
      await contract.withdraw()
      expect(await ethers.provider.getBalance(contract.target)).to.equal(ether(0))

    })
  })
})
