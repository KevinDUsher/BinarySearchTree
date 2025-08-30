class BinarySearchTree{
    constructor(){
        this.root = null;
    }

    insert(value){
        if(this.root == null)
        {
            this.root = new Node(value);
        }
        else{
            let node = this.root;
            let notInserted = true;
            while(notInserted){
                if(value < node.value){
                    if(node.leftNode == null){
                        node.leftNode = new Node(value);
                        node.leftNode.parentNode = node;
                        notInserted = false;
                    }
                    else{
                        node = node.leftNode;
                    }
                }
                else{
                    if(node.rightNode == null){
                        node.rightNode = new Node(value);
                        node.rightNode.parentNode = node;
                        notInserted = false;
                    }
                    else{
                        node = node.rightNode;
                    }
                }
            }
        }
    }

    buildTree(array){
        for(let i = 0; i < array.length; i++){
            this.insert(array[i]);
        }
    }

    find(value){
        let node = this.root;
        let notFound = true;
        while(notFound){
            if(node == null)
            {
                notFound = false;
            }
            if(node.value == value){
                return node;
            }else{
                if(value < node.value){
                    node = node.leftNode;
                }
                else{
                    node = node.rightNode;
                }
            }
        }
        return null;
    }

    deleteItem(value){
        let node = this.find(value);
        if(node == null){
            return null;
        }

        if(node.parentNode == null){
            let rightNode = node.rightNode;
            if(node.rightNode == null && node.leftNode){
                this.root = null;
            }else if(node.rightNode == null){
                this.root = node.leftNode;
            }else{
                this.root = node.rightNode;
            }
            this.root.parentNode = null;
        }

        if(node.rightNode == null && node.leftNode == null){
            if(node.value < node.parentNode.value){
                node.parentNode.leftNode = null;
            }
            else{
                node.parentNode.rightNode = null;
            }
        }else if(node.rightNode == null){
            node.leftNode.parentNode = node.parentNode;
            if(node.value < node.parentNode.value){
                node.parentNode.leftNode = node.leftNode;
            }else{
                node.parentNode.rightNode = node.leftNode;
            }
        }else{
            node.rightNode.parentNode = node.parentNode;
            if(node.leftNode != null){
                node.leftNode.parentNode = node.rightNode;
            }
            if(node.value < node.parentNode.value){
                node.parentNode.leftNode = node.rightNode;
            }else{
                node.parentNode.rightNode = node.rightNode;
            }
        }
    }

    levelOrderForEach(callback){
        let queue = [];
        queue.push(this.root);
        while(queue.length != 0){
            let newQueue = [];
            for(let i = queue.length -1; i >= 0; i--){
                callback(queue[i]);
                if(queue[i].leftNode != null){
                    newQueue.unshift(queue[i].leftNode);
                }
                if(queue[i].rightNode != null){
                    newQueue.unshift(queue[i].rightNode);
                }
            }
            queue = newQueue;
        }
    }

    inOrderForEach(callback){
        if(this.root != null){
            let recursiveFunc = (node) => {
                if(node.leftNode != null){ recursiveFunc(node.leftNode)};
                callback(node);
                if(node.rightNode != null){recursiveFunc(node.rightNode)};
            };
            recursiveFunc(this.root);
        }
    }

    preOrderForEach(callback){
        if(this.root != null){
            let recursiveFunc = (node) => {
                callback(node);
                if(node.leftNode != null){ recursiveFunc(node.leftNode)};
                if(node.rightNode != null){recursiveFunc(node.rightNode)};
            };
            recursiveFunc(this.root);
        }
    }

    postOrderForEach(callback){
        if(this.root != null){
            let recursiveFunc = (node) => {
                if(node.leftNode != null){ recursiveFunc(node.leftNode)};
                if(node.rightNode != null){recursiveFunc(node.rightNode)};
                callback(node);
            };
            recursiveFunc(this.root);
        }
    }
    depth(value){
        let depth = 1;
        let node = this.root;
        let notFound = true;
        while(notFound){
            if(node == null)
            {
                notFound = false;
            }
            if(node.value == value){
                return depth;
            }else{
                if(value < node.value){
                    node = node.leftNode;
                }
                else{
                    node = node.rightNode;
                }
            }
            depth++;
        }
        return null;
    }

    height(value){
        let node = this.find(value);
        if(node == null){return null;};
        let findHeight = (height, node) => {
            if(node == null){ return (height-1)};
            let leftHeight = 0;
            let rightHeight = 0;
            if(node.leftNode != null){ leftHeight = findHeight(height+1, node.leftNode)};
            if(node.rightNode != null){ rightHeight = findHeight(height+1, node.rightNode)};
            return Math.max(leftHeight, rightHeight);
        };

        return findHeight(0, node);
    }

    isBalanced(){
        let balanced = true;
        let checkBalance = (node) => {
            if(node == null){return;}

            const leftvalue  = node.leftNode  ? this.height(node.leftNode.value)  : -1;
            const rightvalue = node.rightNode ? this.height(node.rightNode.value) : -1;
            if(Math.abs(leftvalue - rightvalue) > 1){
                balanced = false;
            }
            checkBalance(node.leftNode);
            checkBalance(node.rightNode);
        };
        checkBalance(this.root);
        return balanced;
    }

    rebalance(){
        if(this.root != null){
            let recursiveFunc = (node) => {
                let returnArray = [];
                if(node.leftNode != null){returnArray = returnArray.concat(recursiveFunc(node.leftNode))}
                returnArray.push(node.value);
                if(node.rightNode != null){returnArray = returnArray.concat(recursiveFunc(node.rightNode))}
                return returnArray;
            };
           let sortedArray = recursiveFunc(this.root);
           this.root = null;
           let balanceArray = (array) => {
                if(array.length == 0){return;}
                let midIndex = Math.floor(array.length/2);
                this.insert(array[midIndex]);
                balanceArray(array.slice(0, midIndex));
                balanceArray(array.slice(midIndex + 1));
           };
           balanceArray(sortedArray);
        }
    }
}