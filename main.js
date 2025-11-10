// https://www.pulumi.com/templates/kubernetes/aws/

import * as eks from "@pulumi/eks";

const cluster = new eks.Cluster("eks-cluster");

export const kubeconfig = cluster.kubeconfig