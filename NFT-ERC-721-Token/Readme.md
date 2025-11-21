<h2 align="left">ERC-721 Token (NFT)</h2>

###

<p align="left">If you're a beginner and haven't studied the ERC token standards before, I highly recommend reading my ERC-20 token guide first, which you can find in this repository.</p>

###

<h3 align="left">What is an NFT?</h3>

###

<p align="left">NFT stands for <strong>non-fungible token</strong>. It refers to a <strong>unique</strong> digital asset stored on a blockchain that cannot be copied, altered, or exchanged on a one-to-one basis like a cryptocurrency. Each NFT represents a unique item, whether digital or physical, and serves as a verifiable <strong>certificate of ownership</strong>, authenticity, and history.<br><br><strong>Remember this:</strong> An NFT is a special digital certificate on the blockchain that <strong>proves you own</strong> a digital item, like an image, video, music track, or virtual collectible, while the actual file is usually stored elsewhere—the NFT itself is just the proof of ownership, <strong>not</strong> the digital media.<br><br>• <strong>Non-fungible:</strong> This means each token is distinct and has its own unique value, unlike a dollar bill or a Bitcoin, which are fungible because one unit is interchangeable with another.<br><br>• <strong>Token:</strong> In this context, a token is a digital asset on a blockchain that represents ownership of something.<br><br>• <strong>What they can represent:</strong> NFTs can represent a wide variety of unique items, including digital art, music, videos, in-game items, domain names, and even deeds to real-world assets such as real estate.</p>

###

<h3 align="left">How to create an ERC-721 token or NFT?</h3>

###

<p align="left">To create an ERC-721 token, you need to write a <strong>smart contract</strong> in a language like Solidity, often using a library like <strong>OpenZeppelin for pre-built standards</strong>. The process involves writing the contract, compiling it, and then deploying it to a blockchain network using a tool like Remix or Hardhat. After deployment, you can use a minting function to create the individual non-fungible tokens (NFTs) and <strong>link them to their metadata</strong>, such as image files stored on a decentralized storage system like <strong>IPFS</strong>.<br><br><br>

<strong>1- Set up your development environment and write the contract:</strong><br><br>
- <strong>Choose a tool:</strong> Use an integrated development environment (IDE) like Remix for a web-based workflow or Hardhat.<br><br>
- <strong>Write the smart contract:</strong><br>
  - Create a new contract file, for example, MyERC721.sol.<br>
  - Import the ERC721 contract from a library like OpenZeppelin to inherit its standard functions.<br>
  - Add a constructor to initialize your token with a name and symbol.<br>
  - Create a mint function that uses the _safeMint internal function from the base contract to create new tokens and assign them to an address.<br><br>
- <strong>Compile the contract:</strong> Use the compiler in your IDE (e.g., Remix) to compile the Solidity code.</p>

###

<div align="left">
  <img height="200" src="ERC721Token.png"  />
</div>

###

<p align="left">
<strong>2- Prepare your NFT metadata:</strong><br><br>
Before you read this part, I want to clarify one important thing: the code above is the base ERC-721 contract, which by default does not store a tokenURI (a reference to the metadata). However, you can implement this functionality by modifying the code (e.g, implement your own storage). Otherwise, you can use ERC721URIStorage, which is an OpenZeppelin extension of the base ERC-721 contract that allows you to set token URIs.<br><br>

- <strong>Store media files:</strong> Upload your NFT's media, such as an image, to a service like IPFS.<br><br>
- <strong>Create a JSON metadata file:</strong> Create a JSON file that describes the token, including a name, description, and the image URI pointing to the media you uploaded to IPFS.<br><br>
<strong>- Upload the JSON file:</strong> Upload the JSON file itself to IPFS and get its hash.<br><br>
<strong>- Get the final URI:</strong> Take the JSON file's hash and prefix it with the IPFS gateway URL (https://ipfs.io/ipfs/) to get the final URI.<br>e.g, let's say hash is "xxxxxxxxx", then the final URI will look like this: https://ipfs.io/ipfs/xxxxxxxxx<br><br><br>
<strong>3- Deploy the contract to the blockchain:</strong><br><br>

- <strong>Connect your wallet:</strong> In your deployment tool (like Remix), connect your wallet (e.g., MetaMask) to the blockchain network where you want to deploy the contract.<br><br>
- <strong>Deploy the contract:</strong> Select your compiled contract, provide the constructor arguments (name and symbol), and deploy it. You will need to pay a gas fee for this transaction.<br><br><br>

<strong>4- Mint and view your NFT:</strong><br><br>

- <strong>Mint an NFT:</strong><br>
  - Find the deployed contract in your deployment tool.<br>
  - Call the mint function you created.<br>
  - Provide the recipient's wallet address and a unique tokenId (e.g., 1).<br>
  - For the URI parameter, input the final IPFS URI of your JSON metadata file. (You'll only get this option if you've implemented token URI storage functionality yourself or if you're using ERC721URIStorage.)<br>
  - Confirm the transaction in your wallet.<br><br>
- <strong>View the NFT:</strong> You can now view the NFT.</p>

###

<h3 align="left">Other Learning Resources:</h3>

###

<p align="left"><strong>01- How to create and deploy an ERC-721 (NFT) - By Quicknode</strong><br><strong>Link:</strong> https://youtu.be/GwFQg8ROZfo<br><br>I highly recommend watching this video because it will give you a deeper understanding of the ERC-721 token.<br><br><br>02- <strong>Chat GPT Conversation:</strong> <br><strong>Link:</strong> https://chatgpt.com/share/69207a2c-a860-8000-bd4b-bedb14c05012<br><br>In this conversation, I asked GPT some questions I had about ERC-721. Must check it out.</p>

###
