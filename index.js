let txLinkElement = document.getElementById('txLink');

async function main() {
    const gc = window.gc

    let gcscript = {
        "type": "script",
        "title": "🚀 TX",
        "description": "Payment",
        "run": {
            "build_tx": {
                "type": "buildTx",
                "tx": {
                    "outputs": [
                        {
                            "address": "addr_test1qrl07u9ssdtdwtzhrt0zrrr79yejxhfvmsmjt9jxqyaz0ktp6ydulqht6r9z4ld0jms3a3c7gw45u32vhc2ftdp2f6rqvz02jw",
                            "assets": [
                                {
                                    "policyId": "ada",
                                    "assetName": "ada",
                                    "quantity": "1000000"
                                }
                            ]
                        }
                    ]
                }
            },
            "sign_tx": {
                "type": "signTxs",
                "namePattern": "Signed Demo Transaction",
                "detailedPermissions": false,
                "txs": [
                    "{get('cache.build_tx.txHex')}"
                ]
            },
            "submit_tx": {
                "type": "submitTxs",
                "namePattern": "Submitted Demo Transaction",
                "txs": "{get('cache.sign_tx')}"
            }
        }
    }

    const actionUrl = await gc.encode.url({
        input: JSON.stringify(gcscript),
        apiVersion: '2',
        network: "preprod"
    })


    console.log(actionUrl)

    txLinkElement.setAttribute("href", actionUrl)

}

window.onload = function () {
    main();
}