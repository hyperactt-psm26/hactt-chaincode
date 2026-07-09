<!-- To deploy against test-network:

Bring up the network: cd fabric-samples/test-network && ./network.sh up createChannel
Package: ./scripts/package-ccaas.sh — outputs hactt_1.0.tgz and prints the exact peer lifecycle commands
Start the server: CHAINCODE_SERVER_ADDRESS=0.0.0.0:9999 CHAINCODE_ID=<id> pnpm start
Or build the Docker image and run it: docker build -t hactt-chaincode . && docker run -e CHAINCODE_SERVER_ADDRESS=0.0.0.0:9999 -e CHAINCODE_ID=<id> -p 9999:9999 hactt-chaincode -->


For init the network go to script

Run ./global-setup.sh (Once)

Run ./new-project.sh project-a

Run ./new-project.sh project-b

Run ./new-project.sh project-c