class Solution {
    isPali(s) {
        let i = 0;
        let j = s.length - 1;

        while (i < j) {
            if (s[i] !== s[j]) return false;
            i++;
            j--;
        }

        return true;
    }

    dfs(i, subset, res) {
        if (i === this.s.length) {
            res.push([...subset]);
            return;
        }

        for (let j = i; j < this.s.length; j++) {
            let cur = this.s.substring(i, j + 1);

            if (this.isPali(cur)) {
                subset.push(cur);
                this.dfs(j + 1, subset, res);
                subset.pop();
            }
        }
    }

    partition(s) {
        this.s = s;
        let res = [];

        this.dfs(0, [], res);

        return res;
    }
}