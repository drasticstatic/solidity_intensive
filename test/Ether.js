import { expect } from 'chai';
import { network } from 'hardhat';

const { ethers } = await network.create();

// Hardhat 3 runs tests as ES modules, which are strict: declare what the examples assign
let accounts, contract, owner

const tokens = (n) => {
  return ethers.parseUnits(n.toString(), 'ether')
}

const ether = tokens

describe('Ether', () => {

  describe('Example 1', () => {
    it('demonstrates Ether units', async () => {
      // Deploy contract with time settings
      const Contract = await ethers.getContractFactory('Ether1')
      contract = await Contract.deploy()

      expect(await contract.value1()).to.equal(await contract.value2())

      expect(await contract.value3()).to.equal(await contract.value4())
      expect(await contract.value4()).to.equal(await contract.value5())

      expect(await contract.value6()).to.equal(await contract.value7())
      expect(await contract.value7()).to.equal(await contract.value8())
    })
  })

  describe('Example 2', () => {
    it('demonstrates "#receive()" function', async () => {
      // Deploy contract with time settings
      const Contract = await ethers.getContractFactory('Ether2')
      contract = await Contract.deploy()

      accounts = await ethers.getSigners()
      owner = accounts[0]

      await owner.sendTransaction({ to: contract.target, value: ether(1) })
      expect(await ethers.provider.getBalance(contract.target)).to.equal(ether(1))
    })
  })

  describe('Example 3', () => {
    it('demonstrates "#fallback()" function', async () => {
      // Deploy contract with time settings
      const Contract = await ethers.getContractFactory('Ether3')
      contract = await Contract.deploy()

      accounts = await ethers.getSigners()
      owner = accounts[0]

      await owner.sendTransaction({ to: contract.target, value: ether(1) })
      expect(await contract.checkBalance()).to.equal(ether(1))
      expect(await contract.count()).to.equal(1)
    })
  })

  describe('Example 4', () => {
    it('demonstrates transferring Ether', async () => {
      // Deploy contract with time settings
      const Contract = await ethers.getContractFactory('Ether4')
      contract = await Contract.deploy()

      // Random address with no balance
      let receiver = '0x3EcEf08D0e2DaD803847E052249bb4F8bFf2D5bB'

      await contract.transfer1(receiver, { value: ether(1) })
      expect(await ethers.provider.getBalance(receiver)).to.equal(ether(1))

      await contract.transfer2(receiver, { value: ether(1) })
      expect(await ethers.provider.getBalance(receiver)).to.equal(ether(2))
    })
  })

  describe('Example 5', () => {
    it('demonstrates payable functions', async () => {
      // Deploy contract with time settings
      const Contract = await ethers.getContractFactory('Ether5')
      contract = await Contract.deploy()

      // Uncomment this line to observe the failure!
      // await contract.deposit1({ value: ether(1) })

      await contract.deposit2({ value: ether(1) })
      expect(await ethers.provider.getBalance(contract.target)).to.equal(ether(1))
    })
  })
})
