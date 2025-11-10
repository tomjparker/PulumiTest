import * as eks from "@pulumi/eks";

const cluster = new eks.Cluster("eks-cluster");

export const kubeconfig = cluster.kubeconfig