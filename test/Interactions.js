import { expect } from 'chai';
import { network } from 'hardhat';

const { ethers } = await network.create();

// Hardhat 3 runs tests as ES modules, which are strict: declare what the examples assign
let accounts, owner

const tokens = (n) => {
  return ethers.parseUnits(n.toString(), 'ether')
}

const ether = tokens

describe('Interactions', () => {

  describe('Example 1', () => {

    it('demonstrates simple contract interaction', async () => {
      const SecretVault = await ethers.getContractFactory('SecretVault')
      let secretVault = await SecretVault.deploy('Secret')

      const Contract = await ethers.getContractFactory('Interactions1')
      let contract = await Contract.deploy(secretVault.target)

      expect(await contract.getSecret()).to.equal('Secret')
      await contract.setSecret('New Secret')
      expect(await contract.getSecret()).to.equal('New Secret')

    })
  })

  describe('Example 2', () => {

    it('demonstrates simple contract interaction', async () => {
      const Token = await ethers.getContractFactory('Token')
      let token = await Token.deploy('My Token', 'MTK', tokens(1000000))

      const Contract = await ethers.getContractFactory('Interactions2')
      let contract = await Contract.deploy()

      accounts = await ethers.getSigners()
      owner = accounts[0]

      // Approve tokens
      await token.approve(contract.target, tokens(1000000))
      // Deposit
      await contract.deposit(token.target, tokens(1000000))

      expect(await token.balanceOf(contract.target)).to.equal(tokens(1000000))
    })
  })
})
